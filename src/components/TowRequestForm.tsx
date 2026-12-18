import React, { useState } from 'react';
import { CheckCircle2, PhoneCall, AlertTriangle } from 'lucide-react';
import { SITE } from '../config/site';
import {
  generateDispatchRef,
  loadDispatchRequests,
  saveDispatchRequest,
  validateTowRequest,
  type TowFormErrors,
} from '../utils/forms';
import type { TowRequestSubmission } from '../types/site';

interface TowRequestFormProps {
  pageSlug: string;
  surface?: 'dark' | 'light' | 'yellow';
  compact?: boolean;
  onSuccess?: (entry: TowRequestSubmission) => void;
}

const ISSUE_OPTIONS = [
  'Car broke down / won’t start',
  'Flatbed tow (AWD / EV / luxury)',
  'Accident / ditch winch out',
  'Dead battery / jump start',
  'Flat tire change',
  'Locked keys in car',
  'Out of fuel (gas / diesel)',
  'Motorcycle towing',
  'Heavy-duty / commercial truck',
  'Scheduled / long-distance tow',
];

export function TowRequestForm({
  pageSlug,
  surface = 'dark',
  compact = false,
  onSuccess,
}: TowRequestFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [issue, setIssue] = useState('');
  const [errors, setErrors] = useState<TowFormErrors>({});
  const [submitted, setSubmitted] = useState<TowRequestSubmission | null>(null);
  const [recentCount, setRecentCount] = useState<number>(() => loadDispatchRequests().length);

  const wrapperClass =
    surface === 'yellow'
      ? 'bg-[#FFC400] text-[#0A0A0A] border-2 border-[#0A0A0A]'
      : surface === 'light'
      ? 'bg-[#FFFFFF] text-[#0A0A0A] border-2 border-[#0A0A0A]'
      : 'bg-[#1A1B1E] text-[#FFFFFF] border border-[#2B2D31]';

  const labelClass =
    surface === 'dark'
      ? 'block text-xs font-bold uppercase tracking-wider text-[#D9DCE0] mb-1'
      : 'block text-xs font-bold uppercase tracking-wider text-[#0A0A0A] mb-1';

  const inputClass = (hasError: boolean) =>
    `w-full min-h-[44px] px-3 py-2 text-sm rounded-none border transition-colors ${
      surface === 'dark'
        ? `bg-[#0A0A0A] text-[#FFFFFF] placeholder-[#6B6F76] ${hasError ? 'border-[#FFC400]' : 'border-[#2B2D31] focus:border-[#FFC400]'}`
        : `bg-[#FFFFFF] text-[#0A0A0A] placeholder-[#6B6F76] ${hasError ? 'border-[#0A0A0A] ring-2 ring-[#0A0A0A]' : 'border-[#0A0A0A] focus:border-[#0A0A0A]'}`
    }`;

  const errorTextClass = surface === 'dark' ? 'text-xs text-[#FFC400] mt-1 font-medium' : 'text-xs text-[#0A0A0A] mt-1 font-bold underline';

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = validateTowRequest({ name, phone, location, vehicle, issue });
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }

    const entry: TowRequestSubmission = {
      refId: generateDispatchRef(),
      name: name.trim(),
      phone: phone.trim(),
      location: location.trim(),
      vehicle: vehicle.trim(),
      issue: issue.trim(),
      submittedAt: new Date().toLocaleString(),
      pageSlug,
    };

    saveDispatchRequest(entry);
    setErrors({});
    setSubmitted(entry);
    setRecentCount((c) => Math.min(5, c + 1));
    setName('');
    setPhone('');
    setLocation('');
    setVehicle('');
    setIssue('');
    onSuccess?.(entry);
  }

  if (submitted) {
    return (
      <div className={`${wrapperClass} p-6`} role="status" aria-live="polite">
        <div className="flex items-start gap-3">
          <CheckCircle2
            className={`h-6 w-6 shrink-0 mt-0.5 ${surface === 'dark' ? 'text-[#FFC400]' : 'text-[#0A0A0A]'}`}
            aria-hidden="true"
          />
          <div>
            <h3 className="font-display text-2xl font-bold uppercase tracking-tight leading-none">
              Request Logged — Ref {submitted.refId}
            </h3>
            <p className={`text-sm mt-2 leading-relaxed ${surface === 'dark' ? 'text-[#D9DCE0]' : 'text-[#2B2D31]'}`}>
              Your tow request for <strong>{submitted.vehicle}</strong> at <strong>{submitted.location}</strong> was saved locally in this preview. For immediate emergency dispatch, call{' '}
              <a href={SITE.phoneHref} className="font-bold underline">
                {SITE.phoneDisplay}
              </a>{' '}
              now and reference <strong>{submitted.refId}</strong>.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={SITE.phoneHref}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 bg-[#0A0A0A] text-[#FFFFFF] border border-[#0A0A0A] font-display text-lg font-bold uppercase tracking-wider hover:bg-[#2B2D31] transition-colors whitespace-nowrap"
              >
                <PhoneCall className="h-4 w-4 text-[#FFC400]" aria-hidden="true" />
                Call {SITE.phoneDisplay}
              </a>
              <button
                type="button"
                onClick={() => setSubmitted(null)}
                className={`min-h-[44px] px-4 py-2 text-xs font-bold uppercase tracking-wider border transition-colors whitespace-nowrap ${
                  surface === 'dark'
                    ? 'border-[#2B2D31] text-[#D9DCE0] hover:border-[#FFC400] hover:text-[#FFFFFF]'
                    : 'border-[#0A0A0A] text-[#0A0A0A] hover:bg-[#F4F5F6]'
                }`}
              >
                Send Another Request
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`${wrapperClass} ${compact ? 'p-5' : 'p-6 sm:p-7'} relative`}
      aria-label="Request a Tow Form"
    >
      <div className="flex items-center justify-between gap-3 mb-4 pb-3 border-b border-current/15">
        <div>
          <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight leading-none">
            Request a Tow
          </h3>
          <p className={`text-xs mt-1 ${surface === 'dark' ? 'text-[#D9DCE0]' : 'text-[#2B2D31]'}`}>
            Short dispatch intake — call {SITE.phoneDisplay} for emergencies.
          </p>
        </div>
        {recentCount > 0 && (
          <span
            className={`text-[11px] font-bold uppercase tracking-wider tabular-nums shrink-0 ${
              surface === 'dark' ? 'text-[#FFC400]' : 'text-[#0A0A0A]'
            }`}
          >
            {recentCount} saved
          </span>
        )}
      </div>

      <div className={`grid gap-3.5 ${compact ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'}`}>
        <div>
          <label htmlFor={`tow-name-${pageSlug}`} className={labelClass}>
            Full Name *
          </label>
          <input
            id={`tow-name-${pageSlug}`}
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            autoComplete="name"
            className={inputClass(Boolean(errors.name))}
          />
          {errors.name && <p className={errorTextClass}>{errors.name}</p>}
        </div>

        <div>
          <label htmlFor={`tow-phone-${pageSlug}`} className={labelClass}>
            Callback Phone *
          </label>
          <input
            id={`tow-phone-${pageSlug}`}
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="(555) 000-0000"
            autoComplete="tel"
            className={inputClass(Boolean(errors.phone))}
          />
          {errors.phone && <p className={errorTextClass}>{errors.phone}</p>}
        </div>

        <div className={compact ? '' : 'sm:col-span-2'}>
          <label htmlFor={`tow-location-${pageSlug}`} className={labelClass}>
            Pickup Location / Highway Exit *
          </label>
          <input
            id={`tow-location-${pageSlug}`}
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Street, cross street, exit or mile marker"
            className={inputClass(Boolean(errors.location))}
          />
          {errors.location && <p className={errorTextClass}>{errors.location}</p>}
        </div>

        <div>
          <label htmlFor={`tow-vehicle-${pageSlug}`} className={labelClass}>
            Vehicle (Year, Make, AWD/EV) *
          </label>
          <input
            id={`tow-vehicle-${pageSlug}`}
            type="text"
            value={vehicle}
            onChange={(e) => setVehicle(e.target.value)}
            placeholder="e.g., 2021 SUV AWD"
            className={inputClass(Boolean(errors.vehicle))}
          />
          {errors.vehicle && <p className={errorTextClass}>{errors.vehicle}</p>}
        </div>

        <div>
          <label htmlFor={`tow-issue-${pageSlug}`} className={labelClass}>
            Issue / Service Needed *
          </label>
          <select
            id={`tow-issue-${pageSlug}`}
            value={issue}
            onChange={(e) => setIssue(e.target.value)}
            className={inputClass(Boolean(errors.issue))}
          >
            <option value="">Select issue…</option>
            {ISSUE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.issue && <p className={errorTextClass}>{errors.issue}</p>}
        </div>
      </div>

      <button
        type="submit"
        className={`mt-4 w-full min-h-[48px] px-6 py-3 font-display text-xl font-extrabold uppercase tracking-wider transition-transform active:translate-y-px cursor-pointer ${
          surface === 'yellow'
            ? 'bg-[#0A0A0A] text-[#FFFFFF] hover:bg-[#1A1B1E]'
            : 'bg-[#FFC400] text-[#0A0A0A] hover:bg-[#FFFFFF] border-2 border-[#0A0A0A]'
        }`}
      >
        Submit Tow Request
      </button>

      <div className="mt-3 flex items-start gap-2 text-[11px] leading-snug">
        <AlertTriangle
          className={`h-3.5 w-3.5 shrink-0 mt-0.5 ${surface === 'dark' ? 'text-[#FFC400]' : 'text-[#0A0A0A]'}`}
          aria-hidden="true"
        />
        <span className={surface === 'dark' ? 'text-[#D9DCE0]' : 'text-[#2B2D31]'}>
          Active traffic lane or crash? Call 911 first, then dial {SITE.phoneDisplay}.
        </span>
      </div>
    </form>
  );
}
