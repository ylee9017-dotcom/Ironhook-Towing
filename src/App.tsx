/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { PageView } from './components/PageView';
import { NotFoundPage } from './components/NotFoundPage';
import { TowRequestForm } from './components/TowRequestForm';
import { LegalModal } from './components/InteractiveTools';
import { SITE } from './config/site';
import { ALL_PAGES } from './data/pages';
import { buildCanonicalUrl, buildPageJsonLd, findPageByPath, normalizeSlug } from './utils/seo';

const JSON_LD_SCRIPT_ID = 'dispatch-structured-data';

function upsertMeta(attrName: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector(`meta[${attrName}="${key}"]`) as HTMLMetaElement | null;
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, key);
    document.head.appendChild(tag);
  }
  tag.content = content;
}

export default function App() {
  const [pathname, setPathname] = useState<string>(() => window.location.pathname || '/');
  const [requestModalOpen, setRequestModalOpen] = useState(false);
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  const activePage = findPageByPath(ALL_PAGES, pathname);

  const navigate = useCallback((slug: string) => {
    const normalized = normalizeSlug(slug);
    if (window.location.pathname !== normalized) {
      window.history.pushState({}, '', normalized);
    }
    setPathname(normalized);
    setRequestModalOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  // Sync browser back/forward buttons
  useEffect(() => {
    const onPopState = () => {
      setPathname(window.location.pathname || '/');
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Escape key closes open modals
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setRequestModalOpen(false);
        setLegalModal(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Dynamic <head> SEO tags, canonical, OG/Twitter, and JSON-LD structured data
  useEffect(() => {
    const origin =
      typeof window !== 'undefined' && window.location.origin.startsWith('http')
        ? window.location.origin
        : SITE.domain;

    if (!activePage) {
      document.title = `Page Not Found (404) | ${SITE.businessName}`;
      upsertMeta(
        'name',
        'description',
        `Page not found. Call ${SITE.businessName} 24/7 at ${SITE.phoneDisplay} for immediate towing and roadside assistance.`
      );
      return;
    }

    document.title = activePage.metaTitle;
    upsertMeta('name', 'description', activePage.metaDescription);
    upsertMeta('property', 'og:title', activePage.metaTitle);
    upsertMeta('property', 'og:description', activePage.metaDescription);
    upsertMeta('property', 'og:url', buildCanonicalUrl(activePage.slug, origin));
    upsertMeta('name', 'twitter:title', activePage.metaTitle);
    upsertMeta('name', 'twitter:description', activePage.metaDescription);

    let canonicalTag = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalTag) {
      canonicalTag = document.createElement('link');
      canonicalTag.rel = 'canonical';
      document.head.appendChild(canonicalTag);
    }
    canonicalTag.href = buildCanonicalUrl(activePage.slug, origin);

    // Replace JSON-LD script block cleanly on every navigation
    const existingScript = document.getElementById(JSON_LD_SCRIPT_ID);
    if (existingScript) {
      existingScript.remove();
    }
    const schemas = buildPageJsonLd(activePage, origin);
    const script = document.createElement('script');
    script.id = JSON_LD_SCRIPT_ID;
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(schemas);
    document.head.appendChild(script);
  }, [activePage]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F5F6] text-[#0A0A0A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-[#FFC400] focus:text-[#0A0A0A] focus:px-4 focus:py-2 focus:font-bold"
      >
        Skip to main content
      </a>

      <Header
        currentSlug={activePage?.slug ?? pathname}
        onNavigate={navigate}
        onOpenRequestModal={() => setRequestModalOpen(true)}
      />

      {activePage ? (
        <PageView
          page={activePage}
          onNavigate={navigate}
          onOpenRequestModal={() => setRequestModalOpen(true)}
        />
      ) : (
        <NotFoundPage attemptedPath={pathname} onNavigate={navigate} />
      )}

      <Footer onNavigate={navigate} onOpenLegal={(type) => setLegalModal(type)} />

      {/* Global Request a Tow Modal triggered by mobile bar & hero/CTA buttons */}
      {requestModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0A0A0A]/80 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Request a Tow Dispatch Modal"
          onClick={() => setRequestModalOpen(false)}
        >
          <div
            className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setRequestModalOpen(false)}
              aria-label="Close request modal"
              className="absolute top-3 right-3 z-20 min-h-[44px] min-w-[44px] inline-flex items-center justify-center bg-[#0A0A0A] text-[#FFFFFF] border-2 border-[#FFC400] hover:bg-[#FFC400] hover:text-[#0A0A0A] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <TowRequestForm pageSlug={activePage?.slug ?? pathname} surface="yellow" />
          </div>
        </div>
      )}

      <LegalModal type={legalModal} onClose={() => setLegalModal(null)} />
    </div>
  );
}
