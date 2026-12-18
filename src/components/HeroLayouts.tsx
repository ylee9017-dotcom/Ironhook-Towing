import React, { useState } from 'react';
import { PhoneCall, ArrowRight, MapPin, ShieldCheck, Clock, DollarSign } from 'lucide-react';
import { SITE } from '../config/site';
import { MAP_PINS } from '../data/pages';
import type { PageData } from '../types/site';
import {
  DispatchImage,
  HazardStripeBar,
  LiveDispatchBadge,
  RoadSignStat,
} from './SignatureElements';
import { TowRequestForm } from './TowRequestForm';

interface HeroProps {
  page: PageData;
  onNavigate: (slug: string) => void;
  onOpenRequestModal: () => void;
}

function HeroActionRow({
  onOpenRequestModal,
  inverted = false,
}: {
  onOpenRequestModal: () => void;
  inverted?: boolean;
}) {
  return (
    <div className="flex flex-wrap items-center gap-3.5 mt-7">
      <a
        href={SITE.phoneHref}
        className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-7 py-3 bg-[#FFC400] text-[#0A0A0A] border-2 border-[#0A0A0A] font-display text-xl font-extrabold uppercase tracking-wider hover:bg-[#FFFFFF] transition-colors whitespace-nowrap"
      >
        <PhoneCall className="h-5 w-5 shrink-0" aria-hidden="true" />
        Call {SITE.phoneDisplay}
      </a>
      <button
        type="button"
        onClick={onOpenRequestModal}
        className={`inline-flex items-center justify-center gap-2 min-h-[52px] px-6 py-3 font-display text-xl font-bold uppercase tracking-wider border-2 transition-colors whitespace-nowrap cursor-pointer ${
          inverted
            ? 'bg-[#0A0A0A] text-[#FFFFFF] border-[#0A0A0A] hover:bg-[#2B2D31]'
            : 'bg-transparent text-[#FFFFFF] border-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#0A0A0A]'
        }`}
      >
        Request a Tow
        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
      </button>
    </div>
  );
}

function HeroTrustBadges({ lightText = true }: { lightText?: boolean }) {
  const cls = lightText ? 'text-[#D9DCE0]' : 'text-[#2B2D31]';
  const iconCls = lightText ? 'text-[#FFC400]' : 'text-[#0A0A0A]';
  return (
    <div className={`mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-bold uppercase tracking-wider ${cls}`}>
      <span className="inline-flex items-center gap-1.5">
        <Clock className={`h-3.5 w-3.5 ${iconCls}`} aria-hidden="true" />
        24/7 Dispatch
      </span>
      <span className="inline-flex items-center gap-1.5">
        <ShieldCheck className={`h-3.5 w-3.5 ${iconCls}`} aria-hidden="true" />
        Licensed &amp; Insured: {SITE.licensedAndInsured}
      </span>
      <span className="inline-flex items-center gap-1.5">
        <DollarSign className={`h-3.5 w-3.5 ${iconCls}`} aria-hidden="true" />
        Upfront Pricing
      </span>
    </div>
  );
}

export function HeroRenderer({ page, onNavigate, onOpenRequestModal }: HeroProps) {
  switch (page.heroType) {
    case 'A':
      return <HeroTypeA page={page} onOpenRequestModal={onOpenRequestModal} />;
    case 'B':
      return <HeroTypeB page={page} onOpenRequestModal={onOpenRequestModal} />;
    case 'C':
      return <HeroTypeC page={page} onOpenRequestModal={onOpenRequestModal} />;
    case 'D':
      return <HeroTypeD page={page} onNavigate={onNavigate} onOpenRequestModal={onOpenRequestModal} />;
    case 'E':
      return <HeroTypeE page={page} onOpenRequestModal={onOpenRequestModal} />;
  }
}

/**
 * Hero A: Full-bleed dark photograph with Safety Yellow overlay request form
 */
function HeroTypeA({ page, onOpenRequestModal }: Omit<HeroProps, 'onNavigate'>) {
  return (
    <section className="relative bg-[#0A0A0A] text-[#FFFFFF] overflow-hidden angle-bottom pb-14 lg:pb-20">
      <div className="absolute inset-0">
        <DispatchImage
          imageKey={page.imageKey}
          priority
          className="w-full h-full object-cover object-center opacity-75"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/92 via-[#0A0A0A]/62 to-[#0A0A0A]/28"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 lg:pt-16 pb-8 lg:pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <LiveDispatchBadge text={page.heroKicker} />
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold uppercase tracking-tight leading-[0.95] mt-5 text-[#FFFFFF]">
              {page.h1}
            </h1>
            <p className="text-base sm:text-lg text-[#D9DCE0] mt-5 max-w-2xl leading-relaxed">
              {page.heroSubtitle}
            </p>
            <HeroActionRow onOpenRequestModal={onOpenRequestModal} />
            <HeroTrustBadges lightText />
          </div>

          <div className="lg:col-span-5">
            <TowRequestForm pageSlug={page.slug} surface="yellow" compact />
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Hero B: Split screen — text left, truck image right, separated by diagonal hazard-stripe divider
 */
function HeroTypeB({ page, onOpenRequestModal }: Omit<HeroProps, 'onNavigate'>) {
  return (
    <section className="bg-[#1A1B1E] text-[#FFFFFF] overflow-hidden border-b-4 border-[#0A0A0A]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch relative">
        <div className="lg:col-span-6 px-4 sm:px-6 lg:px-10 lg:pr-14 py-12 lg:py-16 flex flex-col justify-center relative z-10 bg-[#1A1B1E]">
          <div>
            <LiveDispatchBadge text={page.heroKicker} />
          </div>
          <h1 className="font-display text-5xl sm:text-6xl font-extrabold uppercase tracking-tight leading-[0.95] mt-5 text-[#FFFFFF]">
            {page.h1}
          </h1>
          <p className="text-base sm:text-lg text-[#D9DCE0] mt-5 leading-relaxed max-w-xl">
            {page.heroSubtitle}
          </p>
          <HeroActionRow onOpenRequestModal={onOpenRequestModal} />
          <HeroTrustBadges lightText />
        </div>

        {/* Mobile horizontal hazard stripe divider */}
        <HazardStripeBar className="lg:hidden" />

        <div className="lg:col-span-6 relative min-h-[280px] sm:min-h-[360px] lg:min-h-[480px] bg-[#0A0A0A] overflow-hidden">
          <DispatchImage
            imageKey={page.imageKey}
            priority
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-y-0 -left-8 w-16 hazard-stripe -skew-x-6 border-x-4 border-[#0A0A0A] z-20"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/80 via-transparent to-transparent"
          />
          {page.heroStats && (
            <div className="absolute bottom-4 left-4 lg:left-12 right-4 grid grid-cols-3 gap-2 z-20">
              {page.heroStats.map((st) => (
                <div
                  key={st.label}
                  className="bg-[#0A0A0A]/90 border border-[#FFC400] px-3 py-2 text-[#FFFFFF]"
                >
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[#FFC400] truncate">
                    {st.label}
                  </span>
                  <span className="font-display text-lg sm:text-xl font-extrabold leading-tight tabular-nums block truncate">
                    {st.value}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/**
 * Hero C: Oversized typographic hero on crisp jet black canvas with road-sign stat strip
 */
function HeroTypeC({ page, onOpenRequestModal }: Omit<HeroProps, 'onNavigate'>) {
  return (
    <section className="bg-[#0A0A0A] text-[#FFFFFF] angle-bottom pb-14 lg:pb-18">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 lg:pt-16 pb-8">
        <div className="max-w-4xl">
          <LiveDispatchBadge text={page.heroKicker} />
          <h1 className="font-display text-5xl sm:text-7xl lg:text-[82px] font-extrabold uppercase tracking-tight leading-[0.9] mt-5 text-[#FFFFFF]">
            {page.h1}
          </h1>
          <p className="text-base sm:text-xl text-[#D9DCE0] mt-6 max-w-2xl leading-relaxed">
            {page.heroSubtitle}
          </p>
          <HeroActionRow onOpenRequestModal={onOpenRequestModal} />
          <HeroTrustBadges lightText />
        </div>

        {/* Road-Sign Stat Strip */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl">
          {(page.heroStats ?? [
            { label: 'Average ETA', value: SITE.averageResponseTime, note: 'Confirm live on call' },
            { label: 'Availability', value: '24/7/365', note: 'Live human dispatch' },
            { label: 'Licensed & Insured', value: SITE.licensedAndInsured, note: SITE.licenseNumber },
          ]).map((stat, idx) => (
            <RoadSignStat
              key={stat.label}
              label={stat.label}
              value={stat.value}
              note={stat.note}
              variant={idx === 0 ? 'yellow' : idx === 1 ? 'dark' : 'white'}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Hero D: Tactical Map-style hero with interactive service-area pins
 */
function HeroTypeD({ page, onNavigate, onOpenRequestModal }: HeroProps) {
  const [activePinId, setActivePinId] = useState(MAP_PINS[0].id);
  const activePin = MAP_PINS.find((p) => p.id === activePinId) ?? MAP_PINS[0];

  return (
    <section className="bg-[#0A0A0A] text-[#FFFFFF] border-b-4 border-[#FFC400]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <LiveDispatchBadge text={page.heroKicker} />
            <h1 className="font-display text-5xl sm:text-6xl font-extrabold uppercase tracking-tight leading-[0.94] mt-5">
              {page.h1}
            </h1>
            <p className="text-base sm:text-lg text-[#D9DCE0] mt-5 leading-relaxed max-w-xl">
              {page.heroSubtitle}
            </p>
            <HeroActionRow onOpenRequestModal={onOpenRequestModal} />
            <HeroTrustBadges lightText />
          </div>

          <div className="lg:col-span-6">
            <div className="bg-[#1A1B1E] border-2 border-[#2B2D31] p-4 relative hazard-corner">
              <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-[#2B2D31]">
                <span className="text-xs font-bold uppercase tracking-widest text-[#FFC400]">
                  Service Area Sector Map
                </span>
                <span className="text-xs text-[#D9DCE0] tabular-nums">
                  {SITE.mainCityState}
                </span>
              </div>

              {/* Vector Corridor Grid */}
              <div className="relative h-64 sm:h-72 bg-[#0A0A0A] dispatch-grid-bg border border-[#2B2D31] overflow-hidden">
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  aria-hidden="true"
                >
                  <line x1="0" y1="78" x2="100" y2="20" stroke="#2B2D31" strokeWidth="2.5" />
                  <line x1="12" y1="15" x2="88" y2="85" stroke="#2B2D31" strokeWidth="2" strokeDasharray="3 3" />
                  <line x1="48" y1="0" x2="48" y2="100" stroke="#FFC400" strokeOpacity="0.28" strokeWidth="1" strokeDasharray="2 3" />
                  <circle cx="48" cy="44" r="24" fill="none" stroke="#FFC400" strokeOpacity="0.22" strokeWidth="0.6" />
                  <circle cx="48" cy="44" r="38" fill="none" stroke="#FFC400" strokeOpacity="0.12" strokeWidth="0.6" />
                </svg>

                {MAP_PINS.map((pin) => {
                  const active = pin.id === activePin.id;
                  return (
                    <button
                      key={pin.id}
                      type="button"
                      onClick={() => setActivePinId(pin.id)}
                      style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-bold uppercase tracking-wider border-2 transition-transform cursor-pointer ${
                        active
                          ? 'bg-[#FFC400] text-[#0A0A0A] border-[#0A0A0A] scale-110 z-20'
                          : 'bg-[#1A1B1E] text-[#FFFFFF] border-[#FFC400] hover:scale-105 z-10'
                      }`}
                    >
                      <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span className="whitespace-nowrap">{pin.city}</span>
                    </button>
                  );
                })}
              </div>

              {/* Active Pin Readout */}
              <div className="mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#0A0A0A] border border-[#2B2D31] p-3.5">
                <div>
                  <p className="font-display text-xl font-bold uppercase text-[#FFC400] leading-none">
                    {activePin.city} — ETA {activePin.eta}
                  </p>
                  <p className="text-xs text-[#D9DCE0] mt-1">{activePin.notes}</p>
                </div>
                {activePin.slug !== page.slug && (
                  <button
                    type="button"
                    onClick={() => onNavigate(activePin.slug)}
                    className="shrink-0 min-h-[44px] px-4 py-2 bg-[#FFC400] text-[#0A0A0A] font-display text-sm font-extrabold uppercase tracking-wider hover:bg-[#FFFFFF] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    View City Page
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Hero E: Dispatch Dashboard-style hero with ETA / status matrix cards
 */
function HeroTypeE({ page, onOpenRequestModal }: Omit<HeroProps, 'onNavigate'>) {
  const cards = page.heroStats ?? [
    { label: 'Dispatch Line', value: 'OPEN 24/7', note: 'Live human answer' },
    { label: 'Target ETA', value: SITE.averageResponseTime, note: 'Confirm on phone' },
    { label: 'Fleet Ready', value: 'Flatbed / Lift', note: 'Roadside equipped' },
  ];

  return (
    <section className="relative bg-[#1A1B1E] text-[#FFFFFF] overflow-hidden angle-bottom pb-14 lg:pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 lg:pt-14 pb-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <LiveDispatchBadge text={page.heroKicker} />
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold uppercase tracking-tight leading-[0.94] mt-5">
              {page.h1}
            </h1>
            <p className="text-base sm:text-lg text-[#D9DCE0] mt-5 max-w-2xl leading-relaxed">
              {page.heroSubtitle}
            </p>
            <HeroActionRow onOpenRequestModal={onOpenRequestModal} />
            <HeroTrustBadges lightText />
          </div>

          {/* Right Status Console Matrix */}
          <div className="lg:col-span-5 bg-[#0A0A0A] border-2 border-[#2B2D31] p-5 relative">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#2B2D31]">
              <span className="font-display text-lg font-bold uppercase tracking-wider text-[#FFC400]">
                Dispatch Status Board
              </span>
              <span className="text-xs font-semibold text-[#D9DCE0] tabular-nums">
                {SITE.phoneDisplay}
              </span>
            </div>

            <div className="space-y-3">
              {cards.map((card, i) => (
                <div
                  key={card.label}
                  className={`p-3.5 border flex items-center justify-between gap-4 ${
                    i === 0
                      ? 'bg-[#FFC400] text-[#0A0A0A] border-[#0A0A0A]'
                      : 'bg-[#1A1B1E] text-[#FFFFFF] border-[#2B2D31]'
                  }`}
                >
                  <div>
                    <span
                      className={`block text-[11px] font-bold uppercase tracking-widest ${
                        i === 0 ? 'text-[#0A0A0A]' : 'text-[#FFC400]'
                      }`}
                    >
                      {card.label}
                    </span>
                    <span
                      className={`text-xs ${i === 0 ? 'text-[#2B2D31]' : 'text-[#D9DCE0]'}`}
                    >
                      {card.note}
                    </span>
                  </div>
                  <span className="font-display text-2xl sm:text-3xl font-extrabold uppercase tabular-nums whitespace-nowrap">
                    {card.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 overflow-hidden border border-[#2B2D31] h-32 relative">
              <DispatchImage
                imageKey={page.imageKey}
                priority
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
