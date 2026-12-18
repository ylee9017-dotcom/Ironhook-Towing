import React, { useState } from 'react';
import { Truck } from 'lucide-react';
import { IMAGES, SITE, type ImageKey } from '../config/site';

export function BrandLogo({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const iconDim = size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-11 w-11' : 'h-9 w-9';
  const textClass =
    size === 'sm'
      ? 'text-xl'
      : size === 'lg'
      ? 'text-3xl sm:text-4xl'
      : 'text-2xl sm:text-[26px]';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 64 64"
        aria-hidden="true"
        className={`${iconDim} shrink-0`}
      >
        <polygon
          points="19,3 45,3 61,19 61,45 45,61 19,61 3,45 3,19"
          fill="#FFC400"
          stroke="#0A0A0A"
          strokeWidth="3"
          strokeLinejoin="miter"
        />
        <polygon
          points="21,8 43,8 56,21 56,43 43,56 21,56 8,43 8,21"
          fill="none"
          stroke="#0A0A0A"
          strokeWidth="2"
        />
        <g fill="#0A0A0A">
          <circle cx="32" cy="18" r="5" />
          <circle cx="32" cy="18" r="2.2" fill="#FFC400" />
          <rect x="29" y="21" width="6" height="15" />
          <polygon points="34,27 42.5,33 41,35.5 32.5,29.5" />
          <path d="M29 33 C29 44, 46 44, 46 33 L41 33 C41 38.5, 34 38.5, 34 33 Z" />
          <polygon points="46,33 43.5,27.5 39.8,33" />
          <rect x="18" y="47" width="28" height="3.2" />
        </g>
      </svg>
      <span
        className={`font-display ${textClass} font-extrabold uppercase tracking-tight leading-none text-[#FFFFFF] group-hover:text-[#FFC400] transition-colors`}
      >
        {SITE.shortWordmark}
      </span>
    </span>
  );
}

export function HazardStripeBar({ fine = false, className = '' }: { fine?: boolean; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`${fine ? 'h-2 hazard-stripe-fine' : 'h-3.5 hazard-stripe'} w-full ${className}`}
    />
  );
}

export function RoadLineDivider({ dark = false, className = '' }: { dark?: boolean; className?: string }) {
  return (
    <div aria-hidden="true" className={`w-full overflow-hidden py-1 ${className}`}>
      <div className={dark ? 'road-line-dark' : 'road-line-divider'} />
    </div>
  );
}

export function LiveDispatchBadge({ text = 'Live Dispatch – Available Now' }: { text?: string }) {
  return (
    <div className="inline-flex items-center gap-2.5 bg-[#0A0A0A] border border-[#FFC400] px-3.5 py-1.5 text-xs font-semibold tracking-wider uppercase text-[#FFFFFF]">
      <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
        <span className="dispatch-beacon-ring absolute inline-flex h-full w-full rounded-full bg-[#FFC400]" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#FFC400]" />
      </span>
      <span className="whitespace-nowrap">{text}</span>
    </div>
  );
}

export function RoadSignStat({
  label,
  value,
  note,
  variant = 'yellow',
}: {
  label: string;
  value: string;
  note?: string;
  variant?: 'yellow' | 'dark' | 'white';
}) {
  const styles =
    variant === 'yellow'
      ? 'bg-[#FFC400] text-[#0A0A0A] border-2 border-[#0A0A0A]'
      : variant === 'white'
      ? 'bg-[#FFFFFF] text-[#0A0A0A] border-2 border-[#0A0A0A]'
      : 'bg-[#1A1B1E] text-[#FFFFFF] border-2 border-[#FFC400]';

  const labelStyle = variant === 'dark' ? 'text-[#FFC400]' : 'text-[#0A0A0A]';
  const noteStyle = variant === 'dark' ? 'text-[#D9DCE0]' : 'text-[#2B2D31]';

  return (
    <div className={`${styles} px-4 py-3.5 relative hazard-corner flex flex-col justify-between min-h-[96px]`}>
      <span className={`text-[11px] font-bold uppercase tracking-widest ${labelStyle}`}>{label}</span>
      <span className="font-display text-2xl sm:text-3xl font-extrabold leading-none tracking-tight tabular-nums mt-1">
        {value}
      </span>
      {note && <span className={`text-[11px] font-medium mt-1.5 ${noteStyle}`}>{note}</span>}
    </div>
  );
}

export function DispatchImage({
  imageKey,
  className = '',
  priority = false,
}: {
  imageKey: ImageKey;
  className?: string;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const meta = IMAGES[imageKey];

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#1A1B1E] border border-[#2B2D31] text-[#D9DCE0] p-6 ${className}`}
        role="img"
        aria-label={meta.alt}
      >
        <Truck className="h-10 w-10 text-[#FFC400] mb-3" aria-hidden="true" />
        <p className="text-sm text-center max-w-xs">{meta.alt}</p>
      </div>
    );
  }

  return (
    <img
      src={meta.src}
      alt={meta.alt}
      width={meta.width}
      height={meta.height}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
