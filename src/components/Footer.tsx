import React from 'react';
import { PhoneCall, MapPin, Clock, Mail, ExternalLink } from 'lucide-react';
import { FOOTER_COLUMNS, SITE } from '../config/site';
import { BrandLogo, HazardStripeBar, RoadLineDivider } from './SignatureElements';

interface FooterProps {
  onNavigate: (slug: string) => void;
  onOpenLegal: (type: 'privacy' | 'terms') => void;
}

export function Footer({ onNavigate, onOpenLegal }: FooterProps) {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, slug: string) => {
    e.preventDefault();
    onNavigate(slug);
  };

  return (
    <footer className="bg-[#0A0A0A] text-[#D9DCE0] pb-14 md:pb-0">
      <HazardStripeBar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Column 1: Consistent NAP */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              aria-label={`${SITE.businessName} Home`}
              className="group inline-block"
            >
              <BrandLogo size="lg" />
            </a>
            <p className="text-sm text-[#D9DCE0] leading-relaxed max-w-sm">
              24/7 emergency towing, rollback flatbed transport, heavy-duty recovery, and mobile roadside assistance across {SITE.mainCityState}, {SITE.city2}, {SITE.city3}, and {SITE.city4}.
            </p>
            <div className="space-y-2.5 text-sm pt-2">
              <div className="flex items-start gap-2.5">
                <PhoneCall className="h-4 w-4 text-[#FFC400] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <span className="block text-[11px] uppercase tracking-wider text-[#6B6F76]">24/7 Dispatch</span>
                  <a href={SITE.phoneHref} className="text-[#FFFFFF] font-bold hover:text-[#FFC400] tabular-nums">
                    {SITE.phoneDisplay}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#FFC400] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <span className="block text-[11px] uppercase tracking-wider text-[#6B6F76]">Location / Area</span>
                  <span className="text-[#D9DCE0]">{SITE.addressOrModel}</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="h-4 w-4 text-[#FFC400] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <span className="block text-[11px] uppercase tracking-wider text-[#6B6F76]">Hours</span>
                  <span className="text-[#D9DCE0]">{SITE.hours}</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-[#FFC400] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <span className="block text-[11px] uppercase tracking-wider text-[#6B6F76]">Dispatch / Fleet Email</span>
                  <span className="text-[#D9DCE0] break-all">{SITE.email}</span>
                </div>
              </div>
            </div>
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={SITE.googleReviewLink}
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0A0A0A] bg-[#FFC400] px-3 py-2 hover:bg-[#FFFFFF] transition-colors min-h-[44px]"
              >
                Review Us on Google
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Towing Links */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-xl font-bold uppercase tracking-wider text-[#FFC400] mb-3">
              Towing Services
            </h2>
            <ul className="space-y-2 text-sm">
              {FOOTER_COLUMNS.towing.map((item) => (
                <li key={item.slug}>
                  <a
                    href={item.slug}
                    onClick={(e) => handleLink(e, item.slug)}
                    className="text-[#D9DCE0] hover:text-[#FFC400] transition-colors inline-block py-0.5"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Roadside & Areas */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h2 className="font-display text-xl font-bold uppercase tracking-wider text-[#FFC400] mb-3">
                Roadside Assistance
              </h2>
              <ul className="space-y-2 text-sm">
                {FOOTER_COLUMNS.roadside.map((item) => (
                  <li key={item.slug}>
                    <a
                      href={item.slug}
                      onClick={(e) => handleLink(e, item.slug)}
                      className="text-[#D9DCE0] hover:text-[#FFC400] transition-colors inline-block py-0.5"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold uppercase tracking-wider text-[#FFC400] mb-3">
                Service Areas
              </h2>
              <ul className="space-y-2 text-sm">
                {FOOTER_COLUMNS.areas.map((item) => (
                  <li key={item.slug}>
                    <a
                      href={item.slug}
                      onClick={(e) => handleLink(e, item.slug)}
                      className="text-[#D9DCE0] hover:text-[#FFC400] transition-colors inline-block py-0.5"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Company & Guides */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-xl font-bold uppercase tracking-wider text-[#FFC400] mb-3">
              Company
            </h2>
            <ul className="space-y-2 text-sm">
              {FOOTER_COLUMNS.company.map((item) => (
                <li key={item.slug}>
                  <a
                    href={item.slug}
                    onClick={(e) => handleLink(e, item.slug)}
                    className="text-[#D9DCE0] hover:text-[#FFC400] transition-colors inline-block py-0.5"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#6B6F76] mb-2">Social</h3>
              <ul className="space-y-1.5 text-sm">
                <li>
                  <a href={SITE.socialLinks.googleBusiness} className="text-[#D9DCE0] hover:text-[#FFC400]">
                    Google Business Profile
                  </a>
                </li>
                <li>
                  <a href={SITE.socialLinks.facebook} className="text-[#D9DCE0] hover:text-[#FFC400]">
                    Facebook
                  </a>
                </li>
                <li>
                  <a href={SITE.socialLinks.instagram} className="text-[#D9DCE0] hover:text-[#FFC400]">
                    Instagram
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <RoadLineDivider dark className="my-8" />

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#D9DCE0]">
          <p>
            © {new Date().getFullYear()} {SITE.businessName}. Licensed &amp; Insured: {SITE.licensedAndInsured} · License Ref: {SITE.licenseNumber}.
          </p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-[#FFC400] underline cursor-pointer min-h-[44px] sm:min-h-0"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-[#FFC400] underline cursor-pointer min-h-[44px] sm:min-h-0"
            >
              Terms of Service
            </button>
          </div>
          <a href="https://vorqiva.gardentiger1.chatgpt.site/" target="_blank" rel="noopener noreferrer" className="text-xs text-[#D9DCE0] hover:text-[#FFC400] underline">Website by VORQIVA</a>
        </div>
      </div>
    </footer>
  );
}
