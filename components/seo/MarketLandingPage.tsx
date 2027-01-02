import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import PageCTA from '@/components/studio/PageCTA';
import { BTN_OUTLINE, BTN_PRIMARY, CONTAINER, EYEBROW, H1, SECTION_Y } from '@/components/studio/ui';
import { SeoFaqBlock, SeoRelatedLinks, SeoSectionBlock, jsonLdProps } from './PageSeoContent';
import DocumentLangSync from './DocumentLangSync';
import type { MarketPageContent } from '@/content/seo/market-pages';
import { BOOKING_URL, PAYMENT_TERMS } from '@/lib/pricing';
import {
  SEO_CONSTANTS,
  generateBreadcrumbStructuredData,
  generateFAQStructuredData,
  generateServiceStructuredData,
} from '@/lib/seo';

interface MarketLandingPageProps {
  content: MarketPageContent;
  /** Short market name used in the closing CTA, e.g. "UK" or "German". */
  ctaTitle: string;
  ctaSubtitle?: string;
  /** Breadcrumb label for this page, e.g. "Web design for the UK". */
  breadcrumbLabel: string;
  /** Breadcrumb label for the homepage crumb; native pages pass "Startseite", "Accueil", etc. */
  breadcrumbHomeLabel?: string;
}

/** Highlight the accent phrase inside the H1 without hard-coding markup in the content file. */
function HeroHeading({ h1, accent }: { h1: string; accent?: string }) {
  if (!accent || !h1.includes(accent)) return <>{h1}</>;
  const index = h1.indexOf(accent);
  return (
    <>
      {h1.slice(0, index)}
      <span className="text-primary">{accent}</span>
      {h1.slice(index + accent.length)}
    </>
  );
}

/**
 * Server-rendered market landing page for Europe-focused routes (/europe,
 * /web-design-uk, /shopify-agency-germany). Emits Service, FAQPage and
 * BreadcrumbList JSON-LD alongside the visible copy.
 */
export default function MarketLandingPage({
  content,
  ctaTitle,
  ctaSubtitle,
  breadcrumbLabel,
  breadcrumbHomeLabel = 'Home',
}: MarketLandingPageProps) {
  const url = `${SEO_CONSTANTS.SITE_URL}${content.path}`;
  const ui = content.ui;
  const structured = [
    generateServiceStructuredData({
      name: content.service.name,
      description: content.service.description,
      url,
      areaServed: content.service.areaServed,
      serviceType: content.service.serviceType,
    }),
    generateFAQStructuredData(content.faqs),
    generateBreadcrumbStructuredData([
      { name: breadcrumbHomeLabel, url: SEO_CONSTANTS.SITE_URL },
      { name: breadcrumbLabel, url },
    ]),
  ];

  return (
    <div lang={content.lang} className="bg-background text-foreground">
      <DocumentLangSync lang={content.lang} />
      {structured.map((data, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={jsonLdProps(data)} />
      ))}

      {/* Hero */}
      <section className="pt-28 sm:pt-32 md:pt-40 pb-14 sm:pb-20">
        <div className={CONTAINER}>
          <p className={`${EYEBROW} mb-6`}>{content.eyebrow}</p>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <h1 className={`${H1} lg:col-span-7 break-words`}>
              <HeroHeading h1={content.h1} accent={content.h1Accent} />
            </h1>
            <div className="lg:col-span-5 space-y-7">
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl">{content.lead}</p>
              <div className="flex flex-col min-[420px]:flex-row gap-3">
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={BTN_PRIMARY}
                >
                  {ui?.bookCall ?? 'Book a free 30-minute call'}
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5" aria-hidden="true" />
                </a>
                <Link href="/services" className={BTN_OUTLINE}>
                  {ui?.servicesPricing ?? 'Services & pricing'}
                  <ArrowRight className="w-4 h-4 transition-transform duration-500 group-hover/cta:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <dl className="mt-12 sm:mt-16 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-border pt-6 sm:grid-cols-4">
            {content.facts.map((fact) => (
              <div key={fact.label}>
                <dt className={EYEBROW}>{fact.label}</dt>
                <dd className="mt-2 font-display text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-foreground">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Detail */}
      <section className={`border-t border-border ${SECTION_Y}`}>
        <div className={CONTAINER}>
          <p className={`${EYEBROW} mb-10 sm:mb-14`}>{ui?.detailEyebrow ?? '(02) In detail'}</p>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
            <div className="space-y-14 sm:space-y-16 lg:col-span-8">
              {content.sections.map((section) => (
                <SeoSectionBlock key={section.heading} section={section} />
              ))}
              <SeoFaqBlock faqs={content.faqs} heading={ui?.faqHeading} />
            </div>
            <aside className="lg:col-span-3 lg:col-start-10">
              <SeoRelatedLinks links={content.related} label={ui?.relatedLabel} />
            </aside>
          </div>
        </div>
      </section>

      <PageCTA
        eyebrow={ui?.ctaEyebrow ?? '(03) Next step'}
        title={ctaTitle}
        subtitle={ctaSubtitle ?? `${PAYMENT_TERMS} You will speak directly with the people doing the work.`}
        primary={{ label: ui?.ctaPrimary ?? 'Get a fixed quote' }}
        secondary={{ label: ui?.ctaSecondary ?? 'Or book a call', href: BOOKING_URL, external: true }}
      />
    </div>
  );
}
