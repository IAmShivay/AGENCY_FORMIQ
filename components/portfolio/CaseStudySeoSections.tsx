import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { CONTAINER, EYEBROW, FOCUS_RING, SECTION_Y } from '@/components/studio/ui';
import type { CaseItem, SectionKey } from '@/lib/portfolio-cases';
import { NO_YEAR, hostOf, isNamedClient } from '@/lib/portfolio-format';
import { generateFAQStructuredData } from '@/lib/seo';

export interface CaseSeoFaq {
  question: string;
  answer: string;
}

export interface CaseSeoCopy {
  lead: string;
  body: string;
  approachHeading: string;
  approach: string[];
  checklistHeading: string;
  checklist: string[];
  closing: string;
  faqs: CaseSeoFaq[];
}

const lowerFirst = (value: string) => (/^[A-Z]{2,}/.test(value) ? value : value.charAt(0).toLowerCase() + value.slice(1));

const unique = (values: string[]) => Array.from(new Set(values.map((v) => v.trim()).filter(Boolean)));

const SECTION_APPROACH: Record<SectionKey, string[]> = {
  websites: [
    'Every website project starts with the commercial goal: more qualified enquiries, a clearer story or a faster store. We map the pages around that goal, design the key templates first, then build in weekly milestones on a staging link you can review.',
    'Before launch we check titles, meta descriptions, structured data, redirects and Core Web Vitals, then submit the sitemap to Google Search Console. You get a walkthrough of the CMS and 30 days of post-launch support for fixes and small tweaks.',
    'Before handover we walk you through the CMS, analytics and forms, and hand everything over in your name: domain, hosting, source code, design files and analytics. Once the site is live, your team can edit pages, add case studies or bring in another developer without coming back through us. If you are comparing quotes, ask each studio who owns the domain, hosting and analytics accounts, and what is covered in the first month after launch; that is usually where the differences show.',
  ],
  applications: [
    'Application builds start with the workflow, not the screens. We map who uses the product, what they need to do in it and what can wait for version two, then build the smallest useful release first.',
    'You see a clickable prototype before code starts, a staging build every week and a handover that includes source code, environment notes and documentation. If your team already has developers, we work alongside them in your tools.',
  ],
  design: [
    'Design projects start with a short discovery session: audience, positioning and where the brand is seen. We present two considered directions rather than a pile of options, refine the one you choose and package it so your team can apply it without us.',
    'Every identity is tested in the places it actually has to work, from a phone screen to a printed invoice. Source files and guidelines are handed over on final payment, so you can share the system with any printer, developer or designer.',
  ],
  creatives: [
    'Creative batches start from your brand guidelines or a short style direction agreed in writing. We produce the set on-brand, check every format and include two rounds of revisions with feedback consolidated in one place.',
    'Final files are exported for each channel: 1:1, 4:5 and 9:16 for social, CMYK PDF for print, with safe zones checked for vertical video. Your team also gets the working files so the next post does not need a new project.',
  ],
  'ads-seo': [
    'Campaigns start with the numbers: cost per qualified lead, return on ad spend, or organic clicks and rankings. We fix tracking first so the reporting reflects real enquiries rather than vanity metrics.',
    'From there we run structured changes across targeting, creative and landing pages, review results every week and report against the primary metric agreed before launch. Ads find the message that works; SEO and content keep the traffic coming after the budget stops.',
  ],
};

export function buildCaseSeo(item: CaseItem): CaseSeoCopy {
  const sectionLabel = {
    websites: 'website',
    applications: 'application',
    design: 'design',
    creatives: 'creative',
    'ads-seo': 'marketing',
  }[item.section];
  const namedClient = isNamedClient(item.client);
  const year = item.year && item.year !== NO_YEAR ? item.year : '';
  const discipline = item.discipline || sectionLabel;
  const scopeItems = unique([
    ...(item.highlights?.items ?? []),
    ...(item.section === 'websites' || item.section === 'applications' ? item.tags : []),
  ]);
  const tools = unique(item.tags);
  const scopeList = scopeItems.slice(0, 4).map((s) => lowerFirst(s.replace(/\.$/, ''))).join(', ')
    || `${lowerFirst(discipline)} design, build and launch`;

  const lead = `${item.title} is ${/^[aeiou]/i.test(discipline) ? 'an' : 'a'} ${lowerFirst(discipline)} ${sectionLabel} project delivered by FormiqStudio${namedClient ? ` for ${item.client}` : ''}${year ? ` in ${year}` : ''}. This page sets out what the work covered, how we approached it and what a similar project includes.`;

  const bodyParts = [
    `The scope was agreed in writing before work started, with a fixed quote and a milestone plan. Work covered ${scopeList}.`,
    tools.length ? `Built with ${tools.slice(0, 6).join(', ')}.` : '',
    item.live ? `The live result is at ${hostOf(item.live)}.` : '',
    item.chapters.length
      ? `The brief, approach and outcome are described above in the client's own terms; the notes below explain how we would run a comparable project for you.`
      : '',
  ];

  const checklist = [
    'A fixed written quote covering scope, milestones and timeline before any work starts.',
    item.section === 'websites'
      ? 'A custom design built in React and Next.js, with a CMS, on-page SEO, analytics and 30 days of post-launch support.'
      : item.section === 'applications'
        ? 'Discovery, a clickable prototype, weekly staging builds and a documented handover of source code.'
        : item.section === 'design'
          ? 'Two considered design directions, one refined route, editable source files, guidelines and starter templates.'
          : item.section === 'creatives'
            ? 'On-brand creative exports for every channel, two revision rounds and the working files handed over to your team.'
            : 'Campaign setup, conversion tracking, a shared reporting dashboard and a short monthly report written in plain English.',
    'Weekly milestones on a staging link or shared folder you can open at any time.',
    '50% due at kick-off and 50% at launch, invoiced in GBP, EUR, USD, AED, AUD or INR.',
    'Ongoing improvements after launch, from a partner plan at £1,550 (€1,800) per month with 30 days’ notice.',
  ];

  const faqs: CaseSeoFaq[] = [
    {
      question: `Can FormiqStudio build something similar for my business?`,
      answer: `Yes. Tell us which parts of ${item.title} match your needs and we will map the scope, timeline and fixed price to your content and market. It starts with a free 30-minute call.`,
    },
    {
      question: 'How long does a project like this take?',
      answer: 'Most brand identities take 3–4 weeks, marketing websites 4–6 weeks and Shopify stores 5–8 weeks. Larger platforms are split into milestones so you see working progress every week.',
    },
    {
      question: 'How is the work priced and paid for?',
      answer: 'Every quote is fixed for the agreed scope: 50% to start and 50% at launch, invoiced in GBP, EUR, USD, AED, AUD or INR. Hosting, apps and ad spend are billed at cost and listed upfront.',
    },
  ];

  return {
    lead,
    body: bodyParts.filter(Boolean).join(' '),
    approachHeading: `How do we approach ${lowerFirst(discipline)} projects?`,
    approach: SECTION_APPROACH[item.section],
    checklistHeading: 'What does a project like this include?',
    checklist,
    closing: 'If you are comparing studios, compare what is included rather than the headline price. Redirects, structured data, analytics and after-launch fixes are the parts that most often get left out, and they are the parts we keep in scope.',
    faqs,
  };
}

/** FAQPage JSON-LD for a portfolio case study, built from the same copy rendered below. */
export function caseStudyFaqSchema(item: CaseItem) {
  return generateFAQStructuredData(buildCaseSeo(item).faqs);
}

export default function CaseStudySeoSections({ item }: { item: CaseItem }) {
  const copy = buildCaseSeo(item);
  const links = [
    { href: '/services', label: 'Services and pricing' },
    { href: '/portfolio', label: 'All case studies' },
    { href: '/contact', label: 'Get a fixed quote' },
  ];

  return (
    <section className={`border-t border-border ${SECTION_Y}`}>
      <div className={CONTAINER}>
        <p className={`${EYEBROW} mb-10 sm:mb-14`}>About this project</p>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-14 sm:space-y-16 lg:col-span-8">
            <div>
              <h2 className="font-display text-[1.7rem] leading-[1.08] sm:text-4xl font-semibold tracking-[-0.035em] text-foreground">
                What did this {item.section === 'ads-seo' ? 'campaign' : 'project'} involve?
              </h2>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-foreground/85">{copy.lead}</p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">{copy.body}</p>
            </div>

            <div>
              <h2 className="font-display text-[1.7rem] leading-[1.08] sm:text-4xl font-semibold tracking-[-0.035em] text-foreground">
                {copy.approachHeading}
              </h2>
              {copy.approach.map((paragraph, i) => (
                <p key={i} className="mt-4 text-base leading-relaxed text-muted-foreground">{paragraph}</p>
              ))}
            </div>

            <div>
              <h2 className="font-display text-[1.7rem] leading-[1.08] sm:text-4xl font-semibold tracking-[-0.035em] text-foreground">
                {copy.checklistHeading}
              </h2>
              <ul className="mt-6 border-t border-border">
                {copy.checklist.map((line) => (
                  <li key={line} className="flex items-baseline gap-4 border-b border-border py-3.5">
                    <span aria-hidden="true" className="h-px w-3 shrink-0 translate-y-[-0.3em] bg-foreground/50" />
                    <span className="text-base leading-relaxed text-foreground/85">{line}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">{copy.closing}</p>
            </div>

            <div>
              <h2 className="font-display text-[1.7rem] leading-[1.08] sm:text-4xl font-semibold tracking-[-0.035em] text-foreground">
                Frequently asked questions
              </h2>
              <div className="mt-6 border-t border-border">
                {copy.faqs.map((faq) => (
                  <div key={faq.question} className="border-b border-border py-6">
                    <h3 className="font-display text-xl sm:text-2xl font-semibold leading-snug tracking-[-0.03em] text-foreground">{faq.question}</h3>
                    <p className="mt-3 text-base leading-relaxed text-muted-foreground">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-3 lg:col-start-10">
            <div className="lg:sticky lg:top-28">
              <p className={`${EYEBROW} mb-4`}>Related pages</p>
              <ul className="border-t border-border">
                {links.map((link) => (
                  <li key={link.href} className="border-b border-border">
                    <Link href={link.href} className={`group flex min-h-12 items-center justify-between gap-3 rounded-sm py-3 text-[15px] font-medium text-foreground ${FOCUS_RING}`}>
                      <span className="link-draw">{link.label}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground motion-safe:transition-transform motion-safe:duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
