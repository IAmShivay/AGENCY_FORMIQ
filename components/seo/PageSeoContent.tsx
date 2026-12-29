import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { CONTAINER, EYEBROW, FOCUS_RING, SECTION_Y } from '@/components/studio/ui';
import { PAGE_SEO_CONTENT, type SeoFaq, type SeoRelatedLink, type SeoSection, type SeoTable } from '@/content/seo/page-content';
import { SEO_CONSTANTS, generateFAQStructuredData, generateServiceStructuredData } from '@/lib/seo';

/** Inline links and emphasis inside copy strings rendered with dangerouslySetInnerHTML. */
export const SEO_COPY_LINK =
  '[&_a]:font-medium [&_a]:text-foreground [&_a]:underline [&_a]:decoration-foreground/40 [&_a]:underline-offset-4 [&_a:hover]:decoration-foreground [&_strong]:font-semibold [&_strong]:text-foreground';

export const jsonLdProps = (data: object) => ({
  __html: JSON.stringify(data).replace(/</g, '\\u003c'),
});

export function SeoTableBlock({ table }: { table: SeoTable }) {
  return (
    <div className="mt-6 overflow-x-auto rounded-[18px] border border-border">
      <table className="w-full min-w-[540px] border-collapse text-left text-sm sm:text-base">
        <thead>
          <tr className="border-b border-border bg-muted/60">
            {table.headers.map((header) => (
              <th
                key={header}
                scope="col"
                className="px-4 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row) => (
            <tr key={row.join('|')} className="border-b border-border last:border-b-0">
              {row.map((cell, i) => (
                <td
                  key={i}
                  className={`px-4 py-3 align-top ${i === 0 ? 'font-medium text-foreground' : 'text-muted-foreground'}`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function SeoSectionBlock({ section }: { section: SeoSection }) {
  return (
    <div>
      <h2 className="font-display text-[1.7rem] leading-[1.08] sm:text-4xl font-semibold tracking-[-0.035em] text-foreground">
        {section.heading}
      </h2>
      {section.lead && (
        <p className={`mt-4 text-base sm:text-lg leading-relaxed text-foreground/85 ${SEO_COPY_LINK}`}
          dangerouslySetInnerHTML={{ __html: section.lead }}
        />
      )}
      {section.body?.map((paragraph, i) => (
        <p
          key={i}
          className={`mt-4 text-base leading-relaxed text-muted-foreground ${SEO_COPY_LINK}`}
          dangerouslySetInnerHTML={{ __html: paragraph }}
        />
      ))}
      {section.bullets && section.bullets.length > 0 && (
        <ul className="mt-6 border-t border-border">
          {section.bullets.map((bullet, i) => (
            <li key={i} className="flex items-baseline gap-4 border-b border-border py-3.5">
              <span aria-hidden="true" className="h-px w-3 shrink-0 translate-y-[-0.3em] bg-foreground/50" />
              <span
                className={`text-base leading-relaxed text-foreground/85 ${SEO_COPY_LINK}`}
                dangerouslySetInnerHTML={{ __html: bullet }}
              />
            </li>
          ))}
        </ul>
      )}
      {section.table && <SeoTableBlock table={section.table} />}
    </div>
  );
}

export function SeoFaqBlock({ faqs, heading = 'Frequently asked questions' }: { faqs: SeoFaq[]; heading?: string }) {
  if (faqs.length === 0) return null;
  return (
    <div>
      <h2 className="font-display text-[1.7rem] leading-[1.08] sm:text-4xl font-semibold tracking-[-0.035em] text-foreground">
        {heading}
      </h2>
      <div className="mt-6 border-t border-border">
        {faqs.map((faq) => (
          <div key={faq.question} className="border-b border-border py-6">
            <h3 className="font-display text-xl sm:text-2xl font-semibold leading-snug tracking-[-0.03em] text-foreground">
              {faq.question}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">{faq.answer}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SeoRelatedLinks({ links, label = 'Related pages' }: { links: SeoRelatedLink[]; label?: string }) {
  if (links.length === 0) return null;
  return (
    <div className="lg:sticky lg:top-28">
      <p className={`${EYEBROW} mb-4`}>{label}</p>
      <ul className="border-t border-border">
        {links.map((link) => (
          <li key={link.href} className="border-b border-border">
            <Link
              href={link.href}
              className={`group flex min-h-12 items-center justify-between gap-3 rounded-sm py-3 text-[15px] font-medium text-foreground ${FOCUS_RING}`}
            >
              <span className="link-draw">{link.label}</span>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-muted-foreground motion-safe:transition-transform motion-safe:duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

interface PageSeoContentProps {
  /** Route path used as the key in PAGE_SEO_CONTENT, e.g. "/web". */
  path: string;
  /** Override the FAQ heading if needed. */
  faqHeading?: string;
  className?: string;
}

/**
 * Server-rendered answer-first SEO block: question-style H2 sections, bullets, tables,
 * an FAQ and related links, plus FAQPage and Service JSON-LD read by search/AI crawlers.
 */
export default function PageSeoContent({ path, faqHeading, className = '' }: PageSeoContentProps) {
  const data = PAGE_SEO_CONTENT[path];
  if (!data) return null;

  const url = path === '/' ? SEO_CONSTANTS.SITE_URL : `${SEO_CONSTANTS.SITE_URL}${path}`;
  const faqSchema = data.faqs.length ? generateFAQStructuredData(data.faqs) : null;
  const serviceSchema = data.service
    ? generateServiceStructuredData({
        name: data.service.name,
        description: data.service.description,
        url,
        areaServed: data.service.areaServed,
        serviceType: data.service.serviceType,
      })
    : null;

  return (
    <section className={`border-t border-border ${SECTION_Y} ${className}`}>
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdProps(faqSchema)} />}
      {serviceSchema && <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdProps(serviceSchema)} />}
      <div className={CONTAINER}>
        <p className={`${EYEBROW} mb-10 sm:mb-14`}>{data.eyebrow}</p>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-14 sm:space-y-16 lg:col-span-8">
            {data.sections.map((section) => (
              <SeoSectionBlock key={section.heading} section={section} />
            ))}
            {data.faqs.length > 0 && <SeoFaqBlock faqs={data.faqs} heading={faqHeading} />}
          </div>
          {data.related && data.related.length > 0 && (
            <aside className="lg:col-span-3 lg:col-start-10">
              <SeoRelatedLinks links={data.related} />
            </aside>
          )}
        </div>
      </div>
    </section>
  );
}
