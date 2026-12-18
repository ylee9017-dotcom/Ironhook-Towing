import type { ImageKey } from '../config/site';

export type HeroType = 'A' | 'B' | 'C' | 'D' | 'E';

export type PageCategory =
  | 'home'
  | 'company'
  | 'hub'
  | 'towing'
  | 'roadside'
  | 'location'
  | 'guide'
  | 'contact';

export interface BreadcrumbItem {
  label: string;
  slug: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  detail: string;
  icon:
    | 'phone'
    | 'truck'
    | 'shield'
    | 'wrench'
    | 'map'
    | 'clock'
    | 'check'
    | 'key'
    | 'battery'
    | 'fuel';
}

export interface BenefitCard {
  title: string;
  body: string;
  metricLabel?: string;
}

export interface TableRow {
  label: string;
  col1: string;
  col2: string;
  col3: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface RelatedLink {
  label: string;
  slug: string;
  description: string;
}

export interface ReviewSlot {
  id: string;
  sourceLabel: string;
  quote: string;
  author: string;
  vehicleOrService: string;
  location: string;
}

export interface BlogArticle {
  id: string;
  title: string;
  category: string;
  readTime: string;
  lastUpdated: string;
  author: string;
  summary: string;
  sections: { heading: string; body: string }[];
}

export interface CaseStudy {
  id: string;
  title: string;
  location: string;
  equipmentUsed: string;
  challenge: string;
  outcome: string;
}

export interface DispatchStatusCard {
  label: string;
  value: string;
  note: string;
}

export interface MapPin {
  id: string;
  city: string;
  slug: string;
  corridor: string;
  eta: string;
  x: number;
  y: number;
  notes: string;
}

export interface PageData {
  id: number;
  name: string;
  slug: string;
  category: PageCategory;
  heroType: HeroType;
  imageKey: ImageKey;
  secondaryImageKey?: ImageKey;

  // SEO metadata
  metaTitle: string; // max 60 chars ideally
  metaDescription: string; // max 155 chars ideally
  primaryKeyword: string;
  secondaryKeywords: string[];
  schemaType: 'LocalBusiness' | 'Service' | 'FAQPage' | 'CollectionPage' | 'Blog' | 'ContactPage' | 'AboutPage';
  breadcrumbs: BreadcrumbItem[];

  // Optional author/review line for guides & blog (GEO)
  showAuthorLine?: boolean;

  // Section 1: Hero
  h1: string;
  heroKicker: string;
  heroSubtitle: string;
  heroCtaPrimary?: string;
  heroCtaSecondary?: string;
  heroStats?: DispatchStatusCard[];

  // Section 2: Quick Answer (AEO: 40-60 words)
  quickAnswerQuestion: string;
  quickAnswerText: string;

  // Section 3: Service Explanation (rich unique prose)
  explanationHeading: string;
  explanationParagraphs: string[];
  explanationCallouts?: { heading: string; body: string }[];

  // Section 4: Step-by-step process
  processHeading: string;
  processIntro: string;
  processSteps: ProcessStep[];

  // Section 5: Benefits / why choose us (6 cards)
  benefitsHeading: string;
  benefits: BenefitCard[];

  // Section 6: Vehicle/equipment types covered table or grid
  tableHeading: string;
  tableIntro: string;
  tableHeaders: [string, string, string, string];
  tableRows: TableRow[];

  // Section 7: Service area / local relevance section
  localHeading: string;
  localParagraphs: string[];
  localHighlights: { label: string; detail: string }[];

  // Section 8: Real reviews block (placeholders only)
  reviewsHeading: string;
  reviewsIntro: string;
  reviews: ReviewSlot[];

  // Section 9: FAQ accordion (5-8 questions, 40-60 words each)
  faqHeading: string;
  faqs: FaqItem[];

  // Section 10: Related services / hub-and-spoke internal links
  relatedHeading: string;
  relatedLinks: RelatedLink[];

  // Section 11: Final CTA Banner
  ctaHeading: string;
  ctaSubtext: string;

  // Optional page-specific modules
  hubLinks?: RelatedLink[];
  blogArticles?: BlogArticle[];
  caseStudies?: CaseStudy[];
  showPriceCalculator?: boolean;
  showAreaMap?: boolean;
  showFullContactBlock?: boolean;
  showChecklist?: { title: string; items: string[] };
}

export interface TowRequestSubmission {
  refId: string;
  name: string;
  phone: string;
  location: string;
  vehicle: string;
  issue: string;
  submittedAt: string;
  pageSlug: string;
}
