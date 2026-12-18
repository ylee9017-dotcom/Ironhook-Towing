import type { TowRequestSubmission } from '../types/site';

export interface TowFormInput {
  name: string;
  phone: string;
  location: string;
  vehicle: string;
  issue: string;
}

export interface TowFormErrors {
  name?: string;
  phone?: string;
  location?: string;
  vehicle?: string;
  issue?: string;
}

export function validateTowRequest(input: TowFormInput): {
  valid: boolean;
  errors: TowFormErrors;
} {
  const errors: TowFormErrors = {};

  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Enter your full name so dispatch can confirm your ticket.';
  }

  const digitsOnly = input.phone.replace(/\D/g, '');
  if (!digitsOnly || digitsOnly.length < 7) {
    errors.phone = 'Enter a valid callback phone number (at least 7 digits).';
  }

  if (!input.location.trim() || input.location.trim().length < 4) {
    errors.location = 'Provide a street address, exit number, mile marker, or cross street.';
  }

  if (!input.vehicle.trim() || input.vehicle.trim().length < 3) {
    errors.vehicle = 'Include year, make, or vehicle type (e.g., 2021 SUV, AWD).';
  }

  if (!input.issue.trim()) {
    errors.issue = 'Select or describe what happened to your vehicle.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function generateDispatchRef(seedTime?: number): string {
  const now = seedTime ?? Date.now();
  const suffix = String(now % 100000).padStart(5, '0');
  return `DSP-${suffix}`;
}

export interface PriceEstimateInput {
  serviceType: 'local-tow' | 'flatbed' | 'heavy-duty' | 'motorcycle' | 'winch-out' | 'roadside';
  miles: number;
  afterHours: boolean;
  complexRecovery: boolean;
}

export interface PriceEstimateResult {
  lowEstimate: number;
  highEstimate: number;
  hookupLow: number;
  hookupHigh: number;
  mileageLow: number;
  mileageHigh: number;
  afterHoursAddon: number;
  recoveryAddon: number;
  disclaimer: string;
}

/**
 * Pure illustrative range estimator for the Towing Prices Guide.
 * Clearly labeled as illustrative planning ranges — NOT a binding quote.
 */
export function estimateTowPrice(input: PriceEstimateInput): PriceEstimateResult {
  const safeMiles = Math.max(0, Math.min(500, Math.round(input.miles)));

  const baseRates: Record<
    PriceEstimateInput['serviceType'],
    { hookLow: number; hookHigh: number; perMileLow: number; perMileHigh: number }
  > = {
    'local-tow': { hookLow: 85, hookHigh: 125, perMileLow: 3.5, perMileHigh: 5.5 },
    flatbed: { hookLow: 105, hookHigh: 150, perMileLow: 4.0, perMileHigh: 6.5 },
    'heavy-duty': { hookLow: 250, hookHigh: 450, perMileLow: 8.0, perMileHigh: 14.0 },
    motorcycle: { hookLow: 95, hookHigh: 140, perMileLow: 3.5, perMileHigh: 6.0 },
    'winch-out': { hookLow: 120, hookHigh: 210, perMileLow: 0, perMileHigh: 0 },
    roadside: { hookLow: 65, hookHigh: 110, perMileLow: 0, perMileHigh: 0 },
  };

  const rate = baseRates[input.serviceType];
  const mileageLow = Math.round(safeMiles * rate.perMileLow);
  const mileageHigh = Math.round(safeMiles * rate.perMileHigh);
  const afterHoursAddon = input.afterHours ? 35 : 0;
  const recoveryAddon = input.complexRecovery ? 95 : 0;

  return {
    hookupLow: rate.hookLow,
    hookupHigh: rate.hookHigh,
    mileageLow,
    mileageHigh,
    afterHoursAddon,
    recoveryAddon,
    lowEstimate: rate.hookLow + mileageLow + afterHoursAddon + recoveryAddon,
    highEstimate: rate.hookHigh + mileageHigh + afterHoursAddon + recoveryAddon,
    disclaimer:
      'Illustrative U.S. planning range only. Final towing quotes depend on vehicle condition, access clearance, and confirmed dispatch mileage. Replace base rates in src/utils/forms.ts with your company tariff.',
  };
}

const STORAGE_KEY = 'dispatch_recent_requests_v1';

export function saveDispatchRequest(entry: TowRequestSubmission): void {
  try {
    const existing = loadDispatchRequests();
    const updated = [entry, ...existing].slice(0, 5);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage errors in restricted iframes
  }
}

export function loadDispatchRequests(): TowRequestSubmission[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}
