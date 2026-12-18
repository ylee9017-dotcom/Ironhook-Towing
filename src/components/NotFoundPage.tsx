import React from 'react';
import { PhoneCall, ArrowRight, AlertTriangle } from 'lucide-react';
import { SITE } from '../config/site';
import { HazardStripeBar } from './SignatureElements';

export function NotFoundPage({
  attemptedPath,
  onNavigate,
}: {
  attemptedPath: string;
  onNavigate: (slug: string) => void;
}) {
  const quickLinks = [
    { label: 'Dispatch Home', slug: '/' },
    { label: 'All Services Hub', slug: '/services/' },
    { label: 'Emergency Towing', slug: '/emergency-towing/' },
    { label: 'Roadside Assistance', slug: '/roadside-assistance/' },
    { label: 'Service Areas', slug: '/service-areas/' },
    { label: 'Contact / Request a Tow', slug: '/contact/' },
  ];

  return (
    <main id="main-content" className="bg-[#0A0A0A] text-[#FFFFFF] min-h-[75vh] flex flex-col justify-between">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <span className="inline-flex items-center gap-2 bg-[#FFC400] text-[#0A0A0A] px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-widest">
          <AlertTriangle className="h-4 w-4" aria-hidden="true" />
          Road Closed — 404
        </span>
        <h1 className="font-display text-6xl sm:text-8xl font-extrabold uppercase tracking-tight leading-none mt-6">
          Wrong Exit Taken
        </h1>
        <p className="text-base sm:text-lg text-[#D9DCE0] mt-4 max-w-xl mx-auto leading-relaxed">
          We could not locate <code className="text-[#FFC400] font-semibold">{attemptedPath}</code>. If your vehicle is broken down right now, call live dispatch immediately at {SITE.phoneDisplay}.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href={SITE.phoneHref}
            className="inline-flex items-center gap-2 min-h-[52px] px-7 py-3 bg-[#FFC400] text-[#0A0A0A] font-display text-xl font-extrabold uppercase tracking-wider hover:bg-[#FFFFFF] transition-colors"
          >
            <PhoneCall className="h-5 w-5" aria-hidden="true" />
            Call {SITE.phoneDisplay}
          </a>
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="inline-flex items-center gap-2 min-h-[52px] px-6 py-3 border-2 border-[#FFFFFF] text-[#FFFFFF] font-display text-xl font-bold uppercase tracking-wider hover:bg-[#FFFFFF] hover:text-[#0A0A0A] transition-colors cursor-pointer"
          >
            Back to Home
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-left">
          {quickLinks.map((lnk) => (
            <button
              key={lnk.slug}
              type="button"
              onClick={() => onNavigate(lnk.slug)}
              className="bento-card bg-[#1A1B1E] border border-[#2B2D31] p-4 flex items-center justify-between text-sm font-bold text-[#FFFFFF] hover:text-[#FFC400] cursor-pointer"
            >
              <span>{lnk.label}</span>
              <ArrowRight className="h-4 w-4 text-[#FFC400]" aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
      <HazardStripeBar />
    </main>
  );
}
