import React from 'react';
import type { PageData } from '../types/site';
import { HeroRenderer } from './HeroLayouts';
import {
  BenefitsGridSection,
  Breadcrumbs,
  FaqAccordionSection,
  FinalCtaBanner,
  HubBentoGrid,
  LocalRelevanceSection,
  ProcessStepsSection,
  QuickAnswerBox,
  RelatedServicesSection,
  ReviewsBlockSection,
  ServiceExplanationSection,
  TrustStrip,
  VehicleTableSection,
} from './PageSections';
import {
  BlogArticlesSection,
  ContactDispatchSection,
  InteractiveAreaDirectory,
  TowPriceCalculator,
} from './InteractiveTools';

interface PageViewProps {
  page: PageData;
  onNavigate: (slug: string) => void;
  onOpenRequestModal: () => void;
}

export function PageView({ page, onNavigate, onOpenRequestModal }: PageViewProps) {
  return (
    <main id="main-content" className="bg-[#F4F5F6] min-h-screen">
      {/* 1. Rotating Hero (A / B / C / D / E) */}
      <HeroRenderer
        page={page}
        onNavigate={onNavigate}
        onOpenRequestModal={onOpenRequestModal}
      />

      {/* Conversion Trust Strip on every page */}
      <TrustStrip />

      {/* Inner-page Breadcrumbs */}
      <Breadcrumbs items={page.breadcrumbs} onNavigate={onNavigate} />

      {/* 2. Quick Answer Box (AEO 40–60 words) */}
      <QuickAnswerBox page={page} />

      {/* Optional Full Contact Form & Direct NAP on /contact/ */}
      {page.showFullContactBlock && <ContactDispatchSection pageSlug={page.slug} />}

      {/* Optional Interactive Price Estimator on /towing-prices/ */}
      {page.showPriceCalculator && <TowPriceCalculator />}

      {/* Optional Starter Blog Article Cards on /blog/ */}
      {page.blogArticles && page.blogArticles.length > 0 && (
        <BlogArticlesSection articles={page.blogArticles} />
      )}

      {/* Optional Interactive Map Directory on /service-areas/ & /contact/ */}
      {page.showAreaMap && <InteractiveAreaDirectory onNavigate={onNavigate} />}

      {/* 3. Service Explanation (what, when, how) */}
      <ServiceExplanationSection page={page} />

      {/* Optional Hub Bento Directory Grid (Home, Services Hub, Roadside Hub, Areas Hub) */}
      {page.hubLinks && page.hubLinks.length > 0 && (
        <HubBentoGrid
          heading={
            page.slug === '/'
              ? 'Core Towing & Roadside Capabilities'
              : `Explore All ${page.name} Pages`
          }
          links={page.hubLinks}
          onNavigate={onNavigate}
        />
      )}

      {/* 4. Step-by-Step Process */}
      <ProcessStepsSection page={page} />

      {/* 5. Benefits / Why Choose Us (6 cards) */}
      <BenefitsGridSection page={page} />

      {/* 6. Vehicle / Equipment Types Table */}
      <VehicleTableSection page={page} />

      {/* 7. Service Area / Local Relevance */}
      <LocalRelevanceSection page={page} />

      {/* 8. Real Reviews Block (placeholders only) & optional Case Studies */}
      <ReviewsBlockSection page={page} />

      {/* 9. FAQ Accordion (5–8 questions) */}
      <FaqAccordionSection page={page} />

      {/* 10. Related Services (Internal hub-and-spoke linking) */}
      <RelatedServicesSection page={page} onNavigate={onNavigate} />

      {/* 11. Final CTA Banner (Safety Yellow + Jet Black) */}
      <FinalCtaBanner page={page} onOpenRequestModal={onOpenRequestModal} />
    </main>
  );
}
