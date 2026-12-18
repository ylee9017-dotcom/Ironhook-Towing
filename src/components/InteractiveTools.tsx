import React, { useState } from 'react';
import { Calculator, MapPin, PhoneCall, X, BookOpen } from 'lucide-react';
import { SITE } from '../config/site';
import { MAP_PINS } from '../data/pages';
import type { BlogArticle } from '../types/site';
import { estimateTowPrice, type PriceEstimateInput } from '../utils/forms';
import { TowRequestForm } from './TowRequestForm';

/**
 * Interactive Planning-Range Tow Price Estimator for /towing-prices/
 */
export function TowPriceCalculator() {
  const [serviceType, setServiceType] = useState<PriceEstimateInput['serviceType']>('flatbed');
  const [miles, setMiles] = useState(10);
  const [afterHours, setAfterHours] = useState(false);
  const [complexRecovery, setComplexRecovery] = useState(false);

  const estimate = estimateTowPrice({ serviceType, miles, afterHours, complexRecovery });

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
      <div className="bg-[#0A0A0A] text-[#FFFFFF] border-2 border-[#FFC400] p-6 sm:p-8">
        <div className="flex items-center gap-3 pb-4 mb-6 border-b border-[#2B2D31]">
          <span className="inline-flex h-10 w-10 items-center justify-center bg-[#FFC400] text-[#0A0A0A]">
            <Calculator className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight leading-none">
              Illustrative Tow Cost Estimator
            </h2>
            <p className="text-xs text-[#D9DCE0] mt-1">
              Planning range calculator — call {SITE.phoneDisplay} for an exact confirmed quote.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div>
              <label htmlFor="calc-service" className="block text-xs font-bold uppercase tracking-wider text-[#FFC400] mb-1.5">
                Service Category
              </label>
              <select
                id="calc-service"
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value as PriceEstimateInput['serviceType'])}
                className="w-full min-h-[46px] px-3 bg-[#1A1B1E] text-[#FFFFFF] border border-[#2B2D31] focus:border-[#FFC400] text-sm"
              >
                <option value="local-tow">Standard Local Tow (Wheel-Lift)</option>
                <option value="flatbed">Flatbed / Rollback Tow (AWD / EV / Luxury)</option>
                <option value="motorcycle">Motorcycle Towing (Wheel Chock)</option>
                <option value="winch-out">Off-Road / Ditch Winch Out</option>
                <option value="roadside">Roadside Assist (Jump / Tire / Lockout)</option>
                <option value="heavy-duty">Heavy-Duty Commercial Tow</option>
              </select>
            </div>

            {serviceType !== 'roadside' && serviceType !== 'winch-out' && (
              <div>
                <div className="flex justify-between text-xs font-bold uppercase tracking-wider mb-1.5">
                  <label htmlFor="calc-miles" className="text-[#FFC400]">
                    Estimated Loaded Miles
                  </label>
                  <span className="text-[#FFFFFF] tabular-nums">{miles} miles</span>
                </div>
                <input
                  id="calc-miles"
                  type="range"
                  min={1}
                  max={120}
                  value={miles}
                  onChange={(e) => setMiles(Number(e.target.value))}
                  className="w-full accent-[#FFC400] cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-[#6B6F76] tabular-nums mt-1">
                  <span>1 mi</span>
                  <span>30 mi</span>
                  <span>60 mi</span>
                  <span>120 mi</span>
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-5 pt-1">
              <label className="inline-flex items-center gap-2.5 text-sm text-[#D9DCE0] cursor-pointer min-h-[44px]">
                <input
                  type="checkbox"
                  checked={afterHours}
                  onChange={(e) => setAfterHours(e.target.checked)}
                  className="h-4 w-4 accent-[#FFC400]"
                />
                Overnight / Weekend / Holiday
              </label>
              <label className="inline-flex items-center gap-2.5 text-sm text-[#D9DCE0] cursor-pointer min-h-[44px]">
                <input
                  type="checkbox"
                  checked={complexRecovery}
                  onChange={(e) => setComplexRecovery(e.target.checked)}
                  className="h-4 w-4 accent-[#FFC400]"
                />
                Locked Wheels / Recovery Rigging
              </label>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#1A1B1E] border border-[#2B2D31] p-5">
            <span className="block text-[11px] font-bold uppercase tracking-widest text-[#FFC400]">
              Planning Range (Illustrative)
            </span>
            <p className="font-display text-5xl font-extrabold text-[#FFFFFF] tabular-nums mt-1 leading-none">
              ${estimate.lowEstimate} – ${estimate.highEstimate}
            </p>
            <dl className="mt-4 pt-4 border-t border-[#2B2D31] space-y-2 text-xs">
              <div className="flex justify-between">
                <dt className="text-[#D9DCE0]">Base Hookup / Service</dt>
                <dd className="font-bold tabular-nums">${estimate.hookupLow} – ${estimate.hookupHigh}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#D9DCE0]">Estimated Mileage</dt>
                <dd className="font-bold tabular-nums">${estimate.mileageLow} – ${estimate.mileageHigh}</dd>
              </div>
              {estimate.afterHoursAddon > 0 && (
                <div className="flex justify-between text-[#FFC400]">
                  <dt>After-Hours Differential</dt>
                  <dd className="font-bold tabular-nums">+${estimate.afterHoursAddon}</dd>
                </div>
              )}
              {estimate.recoveryAddon > 0 && (
                <div className="flex justify-between text-[#FFC400]">
                  <dt>Skates / Rigging Add-On</dt>
                  <dd className="font-bold tabular-nums">+${estimate.recoveryAddon}</dd>
                </div>
              )}
            </dl>
            <p className="text-[11px] text-[#D9DCE0] mt-4 leading-relaxed">{estimate.disclaimer}</p>
            <a
              href={SITE.phoneHref}
              className="mt-4 inline-flex items-center justify-center gap-2 w-full min-h-[46px] bg-[#FFC400] text-[#0A0A0A] font-display text-xl font-extrabold uppercase tracking-wider hover:bg-[#FFFFFF] transition-colors"
            >
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
              Confirm Exact Quote
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Interactive Regional Map Embed Placeholder + City Switcher
 */
export function InteractiveAreaDirectory({ onNavigate }: { onNavigate: (slug: string) => void }) {
  const [selectedId, setSelectedId] = useState(MAP_PINS[0].id);
  const selected = MAP_PINS.find((p) => p.id === selectedId) ?? MAP_PINS[0];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
      <div className="bg-[#FFFFFF] border-2 border-[#0A0A0A] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#0A0A0A]">
              Regional Dispatch Coverage Map
            </h2>
            <p className="text-sm text-[#2B2D31] mt-1">
              Select a service zone below to inspect active highway corridors, staged response times, and local routing notes.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-2.5">
            {MAP_PINS.map((pin) => {
              const active = pin.id === selected.id;
              return (
                <button
                  key={pin.id}
                  type="button"
                  onClick={() => setSelectedId(pin.id)}
                  className={`w-full text-left p-4 border-2 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0A0A0A] text-[#FFFFFF] border-[#0A0A0A]'
                      : 'bg-[#F4F5F6] text-[#0A0A0A] border-[#D9DCE0] hover:border-[#0A0A0A]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-2xl font-extrabold uppercase tracking-tight inline-flex items-center gap-2">
                      <MapPin className={`h-4 w-4 ${active ? 'text-[#FFC400]' : 'text-[#0A0A0A]'}`} aria-hidden="true" />
                      {pin.city}
                    </span>
                    <span className={`text-[11px] font-bold uppercase tabular-nums ${active ? 'text-[#FFC400]' : 'text-[#6B6F76]'}`}>
                      {pin.eta}
                    </span>
                  </div>
                  <p className={`text-xs mt-1 ${active ? 'text-[#D9DCE0]' : 'text-[#2B2D31]'}`}>
                    {pin.corridor}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 bg-[#1A1B1E] text-[#FFFFFF] border-2 border-[#0A0A0A] p-6 flex flex-col justify-between min-h-[280px]">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#FFC400]">
                Active Corridor Detail
              </span>
              <h3 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight mt-1">
                {selected.city}
              </h3>
              <p className="text-sm text-[#D9DCE0] mt-2 leading-relaxed">{selected.notes}</p>
              <div className="mt-4 p-4 bg-[#0A0A0A] border border-[#2B2D31] text-xs text-[#D9DCE0] grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <span className="text-[#FFC400] font-bold uppercase tracking-wider block mb-0.5">Dispatch Base</span>
                  <span>{SITE.addressOrModel}</span>
                </div>
                <div>
                  <span className="text-[#FFC400] font-bold uppercase tracking-wider block mb-0.5">Primary Coordinates</span>
                  <span className="tabular-nums">{SITE.geo.latitude}° N, {SITE.geo.longitude.replace('-', '')}° W</span>
                </div>
                <div>
                  <span className="text-[#FFC400] font-bold uppercase tracking-wider block mb-0.5">Active Corridor</span>
                  <span>{selected.corridor}</span>
                </div>
                <div>
                  <span className="text-[#FFC400] font-bold uppercase tracking-wider block mb-0.5">Target Arrival</span>
                  <span>{selected.eta}</span>
                </div>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate(selected.slug)}
                className="min-h-[44px] px-5 py-2.5 bg-[#FFC400] text-[#0A0A0A] font-display text-lg font-extrabold uppercase tracking-wider hover:bg-[#FFFFFF] transition-colors cursor-pointer"
              >
                Open {selected.city} Page
              </button>
              <a
                href={SITE.phoneHref}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 border border-[#D9DCE0] text-[#FFFFFF] font-display text-lg font-bold uppercase tracking-wider hover:border-[#FFC400] hover:text-[#FFC400] transition-colors"
              >
                Call {SITE.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Blog Starter Article Cards + Accessible Full Reader Modal
 */
export function BlogArticlesSection({ articles }: { articles: BlogArticle[] }) {
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
      <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#0A0A0A] mb-6">
        Starter Roadside Safety Articles
      </h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {articles.map((art) => (
          <article
            key={art.id}
            className="bento-card-light bg-[#FFFFFF] border-2 border-[#0A0A0A] p-6 flex flex-col justify-between hazard-corner"
          >
            <div>
              <div className="flex items-center gap-2 text-xs text-[#6B6F76] mb-3">
                <span className="font-bold text-[#0A0A0A]">{art.category}</span>
                <span aria-hidden="true">·</span>
                <span>{art.readTime}</span>
                <span aria-hidden="true">·</span>
                <span>{art.lastUpdated}</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-[#0A0A0A] leading-tight">
                {art.title}
              </h3>
              <p className="text-sm text-[#2B2D31] mt-3 leading-relaxed">{art.summary}</p>
            </div>
            <div className="mt-5 pt-4 border-t border-[#D9DCE0] flex items-center justify-between gap-2">
              <span className="text-[11px] text-[#6B6F76] truncate">By {art.author}</span>
              <button
                type="button"
                onClick={() => setActiveArticle(art)}
                className="shrink-0 inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 bg-[#FFC400] text-[#0A0A0A] border border-[#0A0A0A] font-display text-sm font-extrabold uppercase tracking-wider hover:bg-[#0A0A0A] hover:text-[#FFFFFF] transition-colors cursor-pointer"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                Read Guide
              </button>
            </div>
          </article>
        ))}
      </div>

      {activeArticle && (
        <div
          className="fixed inset-0 z-50 bg-[#0A0A0A]/80 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activeArticle.title}
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="bg-[#FFFFFF] text-[#0A0A0A] border-4 border-[#FFC400] max-w-3xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#D9DCE0]">
              <div>
                <p className="text-xs text-[#6B6F76]">
                  {activeArticle.category} · {activeArticle.readTime} · Updated {activeArticle.lastUpdated}
                </p>
                <h3 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight mt-1 leading-tight">
                  {activeArticle.title}
                </h3>
                <p className="text-xs font-semibold text-[#2B2D31] mt-1">
                  Author / Reviewed by: {activeArticle.author}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close article"
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center border-2 border-[#0A0A0A] hover:bg-[#FFC400] cursor-pointer shrink-0"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              {activeArticle.sections.map((sec) => (
                <div key={sec.heading}>
                  <h4 className="font-display text-2xl font-bold uppercase tracking-tight text-[#0A0A0A]">
                    {sec.heading}
                  </h4>
                  <p className="text-base text-[#2B2D31] mt-2 leading-relaxed">{sec.body}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-5 border-t border-[#D9DCE0] flex flex-wrap items-center justify-between gap-3">
              <a
                href={SITE.phoneHref}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 bg-[#FFC400] text-[#0A0A0A] border-2 border-[#0A0A0A] font-display text-lg font-extrabold uppercase tracking-wider hover:bg-[#0A0A0A] hover:text-[#FFFFFF]"
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                Call {SITE.phoneDisplay}
              </a>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="min-h-[44px] px-5 py-2.5 border-2 border-[#0A0A0A] font-display text-lg font-bold uppercase tracking-wider hover:bg-[#F4F5F6] cursor-pointer"
              >
                Close Guide
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

/**
 * Full Contact Form Section rendered on /contact/
 */
export function ContactDispatchSection({ pageSlug }: { pageSlug: string }) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7">
          <TowRequestForm pageSlug={pageSlug} surface="dark" />
        </div>
        <div className="lg:col-span-5 bg-[#FFFFFF] border-2 border-[#0A0A0A] p-6 space-y-5">
          <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-[#0A0A0A]">
            Direct NAP &amp; Hours
          </h2>
          <dl className="space-y-4 text-sm">
            <div className="pb-3 border-b border-[#D9DCE0]">
              <dt className="text-[11px] font-bold uppercase tracking-widest text-[#6B6F76]">Business Name</dt>
              <dd className="font-bold text-[#0A0A0A] text-base mt-0.5">{SITE.businessName}</dd>
            </div>
            <div className="pb-3 border-b border-[#D9DCE0]">
              <dt className="text-[11px] font-bold uppercase tracking-widest text-[#6B6F76]">24/7 Dispatch Phone</dt>
              <dd className="mt-0.5">
                <a href={SITE.phoneHref} className="font-display text-3xl font-extrabold text-[#0A0A0A] hover:underline tabular-nums">
                  {SITE.phoneDisplay}
                </a>
              </dd>
            </div>
            <div className="pb-3 border-b border-[#D9DCE0]">
              <dt className="text-[11px] font-bold uppercase tracking-widest text-[#6B6F76]">Address / Area</dt>
              <dd className="text-[#2B2D31] mt-0.5">{SITE.addressOrModel}</dd>
            </div>
            <div className="pb-3 border-b border-[#D9DCE0]">
              <dt className="text-[11px] font-bold uppercase tracking-widest text-[#6B6F76]">Operating Hours</dt>
              <dd className="text-[#2B2D31] mt-0.5">{SITE.hours}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-bold uppercase tracking-widest text-[#6B6F76]">Accepted Payments</dt>
              <dd className="text-[#2B2D31] mt-0.5">{SITE.paymentMethods}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

export function LegalModal({
  type,
  onClose,
}: {
  type: 'privacy' | 'terms' | null;
  onClose: () => void;
}) {
  if (!type) return null;

  const isPrivacy = type === 'privacy';

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0A0A0A]/80 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
      onClick={onClose}
    >
      <div
        className="bg-[#FFFFFF] text-[#0A0A0A] border-4 border-[#0A0A0A] max-w-2xl w-full max-h-[80vh] overflow-y-auto p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#D9DCE0]">
          <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight">
            {isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center border-2 border-[#0A0A0A] hover:bg-[#FFC400] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="mt-4 space-y-4 text-sm text-[#2B2D31] leading-relaxed">
          {isPrivacy ? (
            <>
              <p>
                This sample Privacy Policy outlines how {SITE.businessName} handles dispatch contact details across {SITE.mainCityState}, {SITE.city2}, {SITE.city3}, and {SITE.city4}.
              </p>
              <p>
                Information entered in the Request a Tow form (name, phone, vehicle, and location) is stored locally in your browser during this preview and is never sold or shared with third-party marketing lists.
              </p>
              <p>
                For privacy or record requests, contact {SITE.email} or call {SITE.phoneDisplay} (24/7 dispatch desk).
              </p>
            </>
          ) : (
            <>
              <p>
                These Terms of Service apply to towing, recovery, and roadside assistance performed by {SITE.businessName} ({SITE.licenseNumber}) based at {SITE.addressOrModel}.
              </p>
              <p>
                Rate estimates displayed in the Towing Prices Guide are planning ranges only—not binding dispatch contracts. Final fees are confirmed verbally by dispatch before hookup based on vehicle condition, distance, access clearance, and specialized rigging.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
