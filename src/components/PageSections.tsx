import React, { useState } from 'react';
import {
  PhoneCall,
  Truck,
  Shield,
  Wrench,
  MapPin,
  Clock,
  CheckCircle2,
  KeyRound,
  BatteryCharging,
  Fuel,
  ChevronDown,
  ArrowRight,
  ExternalLink,
  ClipboardCheck,
} from 'lucide-react';
import { SITE } from '../config/site';
import type { PageData, ProcessStep } from '../types/site';
import { HazardStripeBar, RoadLineDivider } from './SignatureElements';

function StepIcon({ icon }: { icon: ProcessStep['icon'] }) {
  const cls = 'h-6 w-6 text-[#0A0A0A]';
  switch (icon) {
    case 'phone':
      return <PhoneCall className={cls} aria-hidden="true" />;
    case 'truck':
      return <Truck className={cls} aria-hidden="true" />;
    case 'shield':
      return <Shield className={cls} aria-hidden="true" />;
    case 'wrench':
      return <Wrench className={cls} aria-hidden="true" />;
    case 'map':
      return <MapPin className={cls} aria-hidden="true" />;
    case 'clock':
      return <Clock className={cls} aria-hidden="true" />;
    case 'key':
      return <KeyRound className={cls} aria-hidden="true" />;
    case 'battery':
      return <BatteryCharging className={cls} aria-hidden="true" />;
    case 'fuel':
      return <Fuel className={cls} aria-hidden="true" />;
    default:
      return <CheckCircle2 className={cls} aria-hidden="true" />;
  }
}

export function TrustStrip() {
  const items = [
    { label: '24/7 Dispatch', value: 'Open 365 Days' },
    { label: 'Average ETA', value: SITE.averageResponseTime },
    { label: 'Licensed & Insured', value: SITE.licensedAndInsured },
    { label: 'Pricing Policy', value: 'Upfront Quotes' },
  ];

  return (
    <div className="bg-[#FFFFFF] border-b border-[#D9DCE0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 grid grid-cols-2 lg:grid-cols-4 gap-y-3 lg:gap-y-0 lg:divide-x lg:divide-[#D9DCE0]">
        {items.map((item) => (
          <div
            key={item.label}
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 px-2 lg:px-6 lg:first:pl-0 lg:last:pr-0"
          >
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#6B6F76]">
              {item.label}
            </span>
            <span className="font-display text-xl font-extrabold uppercase text-[#0A0A0A] tabular-nums">
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Breadcrumbs({
  items,
  onNavigate,
}: {
  items: PageData['breadcrumbs'];
  onNavigate: (slug: string) => void;
}) {
  if (items.length <= 1) return null;

  return (
    <nav aria-label="Breadcrumb" className="bg-[#F4F5F6] border-b border-[#D9DCE0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5">
        <ol className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#6B6F76]">
          {items.map((crumb, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <li key={crumb.slug} className="flex items-center gap-2">
                {idx > 0 && <span aria-hidden="true">/</span>}
                {isLast ? (
                  <span aria-current="page" className="font-bold text-[#0A0A0A]">
                    {crumb.label}
                  </span>
                ) : (
                  <a
                    href={crumb.slug}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(crumb.slug);
                    }}
                    className="hover:text-[#0A0A0A] hover:underline"
                  >
                    {crumb.label}
                  </a>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}

export function QuickAnswerBox({ page }: { page: PageData }) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-4">
      <div className="bg-[#FFFFFF] border-2 border-[#0A0A0A] p-6 sm:p-8 relative hazard-corner">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="text-xs font-extrabold uppercase tracking-widest bg-[#FFC400] text-[#0A0A0A] px-2.5 py-1">
            Quick Answer
          </span>
          {page.showAuthorLine && (
            <span className="text-xs text-[#6B6F76]">
              Reviewed by {SITE.reviewerLine} · Updated {SITE.lastUpdated}
            </span>
          )}
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-[#0A0A0A]">
          {page.quickAnswerQuestion}
        </h2>
        <p className="mt-3 text-base sm:text-lg text-[#2B2D31] leading-relaxed max-w-4xl">
          {page.quickAnswerText}
        </p>
      </div>
    </section>
  );
}

export function ServiceExplanationSection({ page }: { page: PageData }) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-8 space-y-5">
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#0A0A0A] leading-[0.98]">
            {page.explanationHeading}
          </h2>
          {page.explanationParagraphs.map((para, i) => (
            <p key={i} className="text-base text-[#2B2D31] leading-relaxed max-w-[72ch]">
              {para}
            </p>
          ))}
        </div>

        <div className="lg:col-span-4 space-y-4">
          {(page.explanationCallouts ?? [
            {
              heading: '24/7 Direct Dispatch',
              body: `Speak directly with our local dispatch desk at ${SITE.phoneDisplay} for immediate truck assignment and honest ETA.`,
            },
            {
              heading: 'Clear Documentation',
              body: 'Receive an itemized receipt covering pickup, destination, loaded miles, and total charges for insurance claims.',
            },
          ]).map((callout) => (
            <div
              key={callout.heading}
              className="bg-[#1A1B1E] text-[#FFFFFF] p-5 border border-[#2B2D31] hazard-corner"
            >
              <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-[#FFC400]">
                {callout.heading}
              </h3>
              <p className="text-sm text-[#D9DCE0] mt-2 leading-relaxed">{callout.body}</p>
            </div>
          ))}
        </div>
      </div>

      {page.showChecklist && (
        <div className="mt-10 bg-[#FFFFFF] border-2 border-[#0A0A0A] p-6 sm:p-8">
          <div className="flex items-center gap-2.5 mb-4">
            <ClipboardCheck className="h-6 w-6 text-[#0A0A0A]" aria-hidden="true" />
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-[#0A0A0A]">
              {page.showChecklist.title}
            </h3>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-[#2B2D31]">
            {page.showChecklist.items.map((item) => (
              <li key={item} className="flex items-start gap-2.5 p-3 bg-[#F4F5F6] border border-[#D9DCE0]">
                <CheckCircle2 className="h-4 w-4 text-[#0A0A0A] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

export function HubBentoGrid({
  heading,
  links,
  onNavigate,
}: {
  heading: string;
  links: NonNullable<PageData['hubLinks']>;
  onNavigate: (slug: string) => void;
}) {
  return (
    <section className="bg-[#0A0A0A] text-[#FFFFFF] py-14 lg:py-18">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#FFFFFF]">
            {heading}
          </h2>
          <span className="text-xs font-bold uppercase tracking-widest text-[#FFC400]">
            {links.length} Dedicated Pages
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {links.map((item, idx) => (
            <a
              key={item.slug}
              href={item.slug}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.slug);
              }}
              className={`bento-card group bg-[#1A1B1E] border border-[#2B2D31] p-6 flex flex-col justify-between hazard-corner ${
                idx === 0 && links.length >= 6 ? 'lg:col-span-2 bg-[#2B2D31]' : ''
              }`}
            >
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#FFC400] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-[#FFFFFF] group-hover:text-[#FFC400] transition-colors mt-2">
                  {item.label}
                </h3>
                <p className="text-sm text-[#D9DCE0] mt-2 leading-relaxed">{item.description}</p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#FFC400]">
                Open Service Guide
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProcessStepsSection({ page }: { page: PageData }) {
  return (
    <section className="bg-[#1A1B1E] text-[#FFFFFF] py-14 lg:py-20 angle-both">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="max-w-3xl mb-10">
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#FFFFFF]">
            {page.processHeading}
          </h2>
          <p className="text-base text-[#D9DCE0] mt-3 leading-relaxed">{page.processIntro}</p>
        </div>

        <RoadLineDivider className="mb-8" />

        <div
          className={`grid grid-cols-1 sm:grid-cols-2 ${
            page.processSteps.length === 5 ? 'lg:grid-cols-5' : 'lg:grid-cols-4'
          } gap-5`}
        >
          {page.processSteps.map((step) => (
            <div
              key={step.number}
              className="bg-[#0A0A0A] border border-[#2B2D31] p-5 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-11 w-11 items-center justify-center bg-[#FFC400]">
                  <StepIcon icon={step.icon} />
                </span>
                <span className="font-display text-4xl font-extrabold text-[#FFC400] tabular-nums leading-none">
                  {step.number}
                </span>
              </div>
              <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-[#FFFFFF] leading-tight mt-1">
                {step.title}
              </h3>
              <p className="text-sm text-[#D9DCE0] leading-relaxed">{step.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BenefitsGridSection({ page }: { page: PageData }) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
      <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#0A0A0A] mb-8">
        {page.benefitsHeading}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {page.benefits.map((b, i) => (
          <div
            key={b.title}
            className="bento-card-light bg-[#FFFFFF] border-2 border-[#D9DCE0] p-6 relative hazard-corner flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#6B6F76] tabular-nums">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {b.metricLabel && (
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0A0A0A]">
                    {b.metricLabel}
                  </span>
                )}
              </div>
              <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight text-[#0A0A0A]">
                {b.title}
              </h3>
              <p className="text-sm text-[#2B2D31] mt-2 leading-relaxed">{b.body}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function VehicleTableSection({ page }: { page: PageData }) {
  return (
    <section className="bg-[#FFFFFF] border-y border-[#D9DCE0] py-14 lg:py-18">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-7">
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#0A0A0A]">
            {page.tableHeading}
          </h2>
          <p className="text-base text-[#2B2D31] mt-2 leading-relaxed">{page.tableIntro}</p>
        </div>

        <div className="overflow-x-auto border-2 border-[#0A0A0A]">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="bg-[#0A0A0A] text-[#FFFFFF]">
                {page.tableHeaders.map((h) => (
                  <th
                    key={h}
                    className="px-4 py-3.5 font-display text-lg font-bold uppercase tracking-wider whitespace-nowrap"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D9DCE0] text-sm">
              {page.tableRows.map((row, idx) => (
                <tr key={row.label} className={idx % 2 === 0 ? 'bg-[#FFFFFF]' : 'bg-[#F4F5F6]'}>
                  <td className="px-4 py-3.5 font-bold text-[#0A0A0A]">{row.label}</td>
                  <td className="px-4 py-3.5 text-[#2B2D31] tabular-nums">{row.col1}</td>
                  <td className="px-4 py-3.5 text-[#2B2D31] tabular-nums">{row.col2}</td>
                  <td className="px-4 py-3.5 text-[#2B2D31]">{row.col3}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export function LocalRelevanceSection({ page }: { page: PageData }) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-18">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7 space-y-4">
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#0A0A0A]">
            {page.localHeading}
          </h2>
          {page.localParagraphs.map((para, i) => (
            <p key={i} className="text-base text-[#2B2D31] leading-relaxed max-w-[70ch]">
              {para}
            </p>
          ))}
        </div>

        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {page.localHighlights.map((hl) => (
            <div key={hl.label} className="bg-[#FFFFFF] border border-[#0A0A0A] p-4">
              <span className="block text-[11px] font-bold uppercase tracking-widest text-[#6B6F76]">
                {hl.label}
              </span>
              <span className="block font-semibold text-sm text-[#0A0A0A] mt-1 leading-snug">
                {hl.detail}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ReviewsBlockSection({ page }: { page: PageData }) {
  return (
    <section className="bg-[#F4F5F6] border-t border-[#D9DCE0] py-14 lg:py-18">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#0A0A0A]">
              {page.reviewsHeading}
            </h2>
            <p className="text-sm sm:text-base text-[#2B2D31] mt-2 leading-relaxed">
              {page.reviewsIntro}
            </p>
          </div>
          <a
            href={SITE.googleReviewLink}
            className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 bg-[#0A0A0A] text-[#FFFFFF] font-display text-lg font-bold uppercase tracking-wider hover:bg-[#FFC400] hover:text-[#0A0A0A] transition-colors whitespace-nowrap"
          >
            Review Us on Google
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {page.reviews.map((rev) => (
            <article
              key={rev.id}
              className="bg-[#FFFFFF] border-2 border-[#0A0A0A] border-l-[6px] border-l-[#FFC400] p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[#6B6F76] mb-3">
                  <span className="font-bold uppercase tracking-wider text-[#0A0A0A]">
                    {rev.sourceLabel}
                  </span>
                  <span>{rev.location}</span>
                </div>
                <p className="text-sm text-[#2B2D31] leading-relaxed italic">
                  “{rev.quote}”
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#D9DCE0] text-xs">
                <p className="font-bold text-[#0A0A0A]">{rev.author}</p>
                <p className="text-[#6B6F76]">{rev.vehicleOrService}</p>
              </div>
            </article>
          ))}
        </div>

        {page.caseStudies && page.caseStudies.length > 0 && (
          <div className="mt-12">
            <h3 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#0A0A0A] mb-6">
              Recent Recovery Case Studies
            </h3>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {page.caseStudies.map((cs) => (
                <article key={cs.id} className="bg-[#1A1B1E] text-[#FFFFFF] p-6 border border-[#2B2D31] hazard-corner">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#FFC400]">
                    {cs.location}
                  </span>
                  <h4 className="font-display text-2xl font-bold uppercase tracking-tight mt-2">
                    {cs.title}
                  </h4>
                  <p className="text-xs text-[#D9DCE0] mt-2 font-semibold">
                    Equipment: {cs.equipmentUsed}
                  </p>
                  <div className="mt-4 space-y-2.5 text-sm text-[#D9DCE0] leading-relaxed">
                    <p><strong className="text-[#FFFFFF]">Challenge:</strong> {cs.challenge}</p>
                    <p><strong className="text-[#FFC400]">Outcome:</strong> {cs.outcome}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export function FaqAccordionSection({ page }: { page: PageData }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-18">
      <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#0A0A0A] mb-8">
        {page.faqHeading}
      </h2>

      <div className="divide-y divide-[#D9DCE0] border-2 border-[#0A0A0A] bg-[#FFFFFF]">
        {page.faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          const panelId = `faq-panel-${page.id}-${idx}`;
          const btnId = `faq-btn-${page.id}-${idx}`;
          return (
            <div key={faq.question}>
              <h3>
                <button
                  id={btnId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full min-h-[56px] px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#F4F5F6] transition-colors cursor-pointer"
                >
                  <span className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight text-[#0A0A0A]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#0A0A0A] transition-transform duration-150 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </h3>
              {isOpen && (
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  className="px-5 pb-5 pt-1 text-sm sm:text-base text-[#2B2D31] leading-relaxed bg-[#F4F5F6]/60 border-t border-[#D9DCE0]"
                >
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function RelatedServicesSection({
  page,
  onNavigate,
}: {
  page: PageData;
  onNavigate: (slug: string) => void;
}) {
  return (
    <section className="bg-[#FFFFFF] border-t border-[#D9DCE0] py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#0A0A0A] mb-6">
          {page.relatedHeading}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {page.relatedLinks.map((link) => (
            <a
              key={link.slug}
              href={link.slug}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(link.slug);
              }}
              className="bento-card-light bg-[#F4F5F6] border-2 border-[#D9DCE0] p-5 flex flex-col justify-between"
            >
              <div>
                <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-[#0A0A0A]">
                  {link.label}
                </h3>
                <p className="text-sm text-[#2B2D31] mt-1.5 leading-relaxed">{link.description}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#0A0A0A]">
                Read More
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCtaBanner({
  page,
  onOpenRequestModal,
}: {
  page: PageData;
  onOpenRequestModal: () => void;
}) {
  return (
    <section className="bg-[#FFC400] text-[#0A0A0A] border-t-4 border-[#0A0A0A]">
      <HazardStripeBar fine />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-18 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight leading-[0.95] text-[#0A0A0A]">
            {page.ctaHeading}
          </h2>
          <p className="text-base sm:text-lg text-[#0A0A0A] font-medium mt-3 leading-relaxed">
            {page.ctaSubtext}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 shrink-0">
          <a
            href={SITE.phoneHref}
            className="inline-flex items-center justify-center gap-3 min-h-[60px] px-8 py-3 bg-[#0A0A0A] text-[#FFC400] font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-wide hover:bg-[#1A1B1E] transition-colors whitespace-nowrap tabular-nums"
          >
            <PhoneCall className="h-7 w-7 shrink-0" aria-hidden="true" />
            {SITE.phoneDisplay}
          </a>
          <button
            type="button"
            onClick={onOpenRequestModal}
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-2.5 bg-[#FFFFFF] text-[#0A0A0A] border-2 border-[#0A0A0A] font-display text-lg font-extrabold uppercase tracking-wider hover:bg-[#0A0A0A] hover:text-[#FFFFFF] transition-colors whitespace-nowrap cursor-pointer"
          >
            Request a Tow Online
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
