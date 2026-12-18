import React, { useState } from 'react';
import { Menu, PhoneCall, X, Truck } from 'lucide-react';
import { FOOTER_COLUMNS, PRIMARY_NAV, SITE } from '../config/site';
import { normalizeSlug } from '../utils/seo';
import { BrandLogo } from './SignatureElements';

interface HeaderProps {
  currentSlug: string;
  onNavigate: (slug: string) => void;
  onOpenRequestModal: () => void;
}

export function Header({ currentSlug, onNavigate, onOpenRequestModal }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, slug: string) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(slug);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#0A0A0A] border-b-2 border-[#FFC400] text-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-[72px] flex items-center justify-between gap-6">
          {/* Zone 1: Brand Logo & Wordmark */}
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            aria-label={`${SITE.businessName} Home`}
            className="group whitespace-nowrap shrink-0 focus-visible:outline-[#FFC400]"
          >
            <BrandLogo size="md" />
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7">
            {PRIMARY_NAV.map((item) => {
              const active = normalizeSlug(currentSlug) === normalizeSlug(item.slug);
              return (
                <a
                  key={item.slug}
                  href={item.slug}
                  onClick={(e) => handleLinkClick(e, item.slug)}
                  className={`text-sm font-semibold tracking-wide transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
                    active
                      ? 'text-[#FFC400] border-[#FFC400]'
                      : 'text-[#D9DCE0] border-transparent hover:text-[#FFFFFF] hover:border-[#FFC400]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action (click-to-call button) + mobile drawer trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={SITE.phoneHref}
              className="hidden sm:inline-flex items-center gap-2 min-h-[44px] px-5 py-2 bg-[#FFC400] text-[#0A0A0A] font-display text-lg font-extrabold uppercase tracking-wider hover:bg-[#FFFFFF] transition-colors whitespace-nowrap shrink-0"
            >
              <PhoneCall className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="tabular-nums">Call {SITE.phoneDisplay}</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] border border-[#2B2D31] text-[#FFFFFF] hover:border-[#FFC400] hover:text-[#FFC400] transition-colors cursor-pointer"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Full 25-page accessible mobile / tablet drawer */}
        {menuOpen && (
          <div
            id="mobile-nav-drawer"
            className="lg:hidden bg-[#1A1B1E] border-t border-[#2B2D31] max-h-[75vh] overflow-y-auto"
          >
            <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#FFC400] mb-3">
                  Towing &amp; Recovery
                </p>
                <ul className="space-y-1">
                  {FOOTER_COLUMNS.towing.map((item) => (
                    <li key={item.slug}>
                      <a
                        href={item.slug}
                        onClick={(e) => handleLinkClick(e, item.slug)}
                        className="block py-2 text-sm text-[#D9DCE0] hover:text-[#FFC400] min-h-[44px] flex items-center"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#FFC400] mb-3">
                    Roadside Assistance
                  </p>
                  <ul className="space-y-1">
                    {FOOTER_COLUMNS.roadside.map((item) => (
                      <li key={item.slug}>
                        <a
                          href={item.slug}
                          onClick={(e) => handleLinkClick(e, item.slug)}
                          className="block py-2 text-sm text-[#D9DCE0] hover:text-[#FFC400] min-h-[44px] flex items-center"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#FFC400] mb-3">
                    Service Areas &amp; Company
                  </p>
                  <ul className="space-y-1">
                    {[...FOOTER_COLUMNS.areas, ...FOOTER_COLUMNS.company].map((item) => (
                      <li key={item.slug}>
                        <a
                          href={item.slug}
                          onClick={(e) => handleLinkClick(e, item.slug)}
                          className="block py-2 text-sm text-[#D9DCE0] hover:text-[#FFC400] min-h-[44px] flex items-center"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Mobile sticky bottom action bar (56px height + 56px header = 112px <= 15% of 844px viewport) */}
      <div
        className="md:hidden fixed bottom-0 inset-x-0 z-40 h-14 bg-[#0A0A0A] border-t-2 border-[#FFC400] grid grid-cols-2"
        role="region"
        aria-label="Quick emergency actions"
      >
        <a
          href={SITE.phoneHref}
          className="flex items-center justify-center gap-2 min-h-[44px] bg-[#FFC400] text-[#0A0A0A] font-display text-lg font-extrabold uppercase tracking-wider whitespace-nowrap"
        >
          <PhoneCall className="h-4 w-4 shrink-0" aria-hidden="true" />
          Call Now
        </a>
        <button
          type="button"
          onClick={onOpenRequestModal}
          className="flex items-center justify-center gap-2 min-h-[44px] bg-[#0A0A0A] text-[#FFFFFF] font-display text-lg font-extrabold uppercase tracking-wider whitespace-nowrap border-l border-[#2B2D31] cursor-pointer"
        >
          <Truck className="h-4 w-4 text-[#FFC400] shrink-0" aria-hidden="true" />
          Request a Tow
        </button>
      </div>
    </>
  );
}
