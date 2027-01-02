import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { CONTAINER, EYEBROW, FOCUS_RING, H2 } from '@/components/studio/ui';

/**
 * Homepage internal-link hub for the market landing pages. Server-rendered so
 * Google sees the links in the initial HTML, not after hydration.
 */
const markets = [
  {
    href: '/europe',
    name: 'Europe',
    summary: 'Web design and Shopify for European brands — EUR or GBP pricing, 4–8 week builds, calls in European mornings.',
  },
  {
    href: '/web-design-uk',
    name: 'United Kingdom',
    summary: 'Fixed-price websites for UK businesses from £4,300, invoiced in GBP, with calls in UK mornings.',
  },
  {
    href: '/shopify-agency-germany',
    name: 'Germany',
    summary: 'Shopify stores for brands selling in Germany from €6,500 — German checkout, 19% VAT and the legal pages shoppers expect.',
  },
  {
    href: '/webdesign-agentur-berlin',
    name: 'Webdesign Agentur Berlin',
    summary: 'German-language page for Berlin businesses — websites from €5,000, Shopify shops from €6,500, fixed euro quotes.',
  },
  {
    href: '/webdesign-agentur-muenchen',
    name: 'Webdesign Agentur München',
    summary: 'German-language page for Munich and Oberbayern — websites from €5,000, Shopify shops from €6,500, calls in European mornings.',
  },
  {
    href: '/website-laten-maken',
    name: 'Website laten maken (Nederland)',
    summary: 'Dutch-language page for businesses in the Netherlands — websites from €5,000, Shopify webshops from €6,500, iDEAL-ready checkout.',
  },
  {
    href: '/agence-web-france',
    name: 'Agence web France',
    summary: 'French-language page for businesses in France — websites from €5,000, Shopify boutiques from €6,500, RGPD-aware cookie consent.',
  },
  {
    href: '/web-design-australia',
    name: 'Australia',
    summary: 'Fixed-price websites for Australian businesses from A$8,200, invoiced in AUD, with calls in Australian afternoons.',
  },
  {
    href: '/web-design-durgapur',
    name: 'Durgapur',
    summary: 'Our home base in West Bengal — websites, Shopify stores and brand identities for local businesses.',
  },
];

export default function MarketLinks() {
  return (
    <section aria-labelledby="markets-title" className="relative bg-background text-foreground py-14 sm:py-24 lg:py-28">
      <div className={CONTAINER}>
        <div className="grid gap-4 md:gap-6 lg:grid-cols-12 lg:items-end mb-8 md:mb-12">
          <div className="lg:col-span-7">
            <p className={`${EYEBROW} mb-3 md:mb-5`}>(07) Where we work</p>
            <h2 id="markets-title" className={H2}>
              Local pages for your <span className="text-primary">market</span>
            </h2>
          </div>
          <p className="lg:col-span-4 lg:col-start-9 text-base md:text-lg text-muted-foreground leading-relaxed">
            We work remotely from Durgapur with brands in Europe, the UK, Australia and India. Each page covers local
            pricing, timelines and what changes on the ground.
          </p>
        </div>

        <ul className="border-t border-border">
          {markets.map((market, i) => (
            <li key={market.href} className="border-b border-border">
              <Link
                href={market.href}
                className={`group grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-1.5 py-5 md:py-6 items-baseline rounded-sm ${FOCUS_RING}`}
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground md:col-span-1">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="font-display text-2xl sm:text-[1.75rem] font-semibold tracking-[-0.03em] leading-tight text-foreground group-hover:text-primary transition-colors md:col-span-3">
                  {market.name}
                </h3>
                <p className="text-sm sm:text-[15px] text-muted-foreground leading-relaxed md:col-span-7">
                  {market.summary}
                </p>
                <span
                  className="hidden md:flex md:col-span-1 md:justify-end text-foreground/60 group-hover:text-primary transition-colors"
                  aria-hidden="true"
                >
                  <ArrowUpRight className="w-5 h-5 motion-safe:transition-transform motion-safe:duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
          Prices set per currency · Fixed quotes after a free 30-minute call
        </p>
      </div>
    </section>
  );
}
