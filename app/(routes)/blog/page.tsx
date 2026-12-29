import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Metadata } from 'next';
import { getBlogPostsPaginated, getAllCategories, slugifyTaxonomy } from '@/lib/blog';
import { SEO_CONSTANTS, buildPageMetadata, fitMetaDescription, generateFAQStructuredData } from '@/lib/seo';
import { getCategoryContent } from '@/content/seo/taxonomy-content';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import PageHeader from '@/components/studio/PageHeader';
import { CONTAINER, EYEBROW, FOCUS_RING, SECTION_Y } from '@/components/studio/ui';
import { SeoFaqBlock, SeoRelatedLinks, SeoSectionBlock, jsonLdProps } from '@/components/seo/PageSeoContent';
import type { SeoSection } from '@/content/seo/page-content';

export const metadata: Metadata = buildPageMetadata({
  title: 'Insights on Web, Design & Marketing',
  description: fitMetaDescription(
    'Practical guides on web development, Shopify, SEO and digital marketing from the FormiqStudio team, written in plain English with real numbers and honest timelines.',
  ),
  path: '/blog',
  image: '/images/blog/og-image.jpg',
  imageAlt: 'FormiqStudio Blog',
});

export const dynamic = 'force-dynamic';

const HUB_SECTIONS: SeoSection[] = [
  {
    heading: 'What do we write about on the FormiqStudio blog?',
    lead: 'Notes from a small studio that designs, builds and markets websites for clients in India, the UK, Europe, the US and the UAE. Every article is written by the people doing the work, with real prices, honest timelines and no filler.',
    body: [
      'The blog is split into three broad themes, so you can go straight to what you need:',
    ],
    bullets: [
      '<strong>Pricing and scope.</strong> What websites, Shopify stores and campaigns cost in the UK, Europe and India, what changes the quote and where businesses tend to overspend. Start with <a href="/blog/shopify-agency-cost-uk-2026">Shopify agency costs in the UK</a> or <a href="/blog/web-design-agency-cost-europe-2026">web design agency costs in Europe</a>.',
      '<strong>Platforms and build guides.</strong> How Shopify, Next.js and marketplaces work in practice, written from live projects such as the <a href="/work/luxehouse">LuxeHouse storefront</a> and <a href="/work/clearcrm">ClearCRM</a>. See our <a href="/web">web development</a> and <a href="/shopify">Shopify development</a> services for the full scope.',
      '<strong>Local search, marketing and AI search.</strong> Google Business Profile, reviews, Facebook ads and how to get cited by ChatGPT, Perplexity and Google AI Overviews. Read the <a href="/blog/get-found-in-ai-search-geo-guide-2026">GEO guide for 2026</a> or browse the <a href="/blog/category/digital-marketing">digital marketing articles</a>.',
    ],
  },
  {
    heading: 'How do we choose what to publish?',
    lead: 'We only publish articles that answer a question a real client or business owner has asked us. That keeps the archive useful instead of padded.',
    body: [
      'Each guide starts from a question we hear on calls, in briefs or in search queries: what does this cost, how long does it take, which platform should I pick, is this worth paying for? We answer it in the opening paragraph, then add the detail that helps you make a decision. Prices come from our <a href="/services">published pricing</a>, not from thin air.',
      'We update articles when prices or rules change, and we date every post so you can see how current it is. If you spot something out of date, email us at hello@formiqstudio.in and we will fix it.',
    ],
  },
];

const HUB_FAQS = [
  {
    question: 'Who writes the FormiqStudio blog?',
    answer:
      'Articles are written by Shivay Sharma, founder and full-stack developer at FormiqStudio, with input from the designers and developers who deliver the client work. Every guide is checked against live projects and our published pricing before it goes out.',
  },
  {
    question: 'Can I quote or repurpose an article?',
    answer:
      'Yes, for short quotes with a credit and a link back to the original page. For full reproductions or translations, ask us first by email at hello@formiqstudio.in.',
  },
  {
    question: 'Do you accept guest posts or paid links?',
    answer:
      'No. We do not sell links or publish sponsored articles. If you have a useful case study or original data relevant to our readers, you can send a short pitch to hello@formiqstudio.in and we will take a look.',
  },
];

const HUB_RELATED = [
  { href: '/services', label: 'Services and pricing' },
  { href: '/europe', label: 'Working with European brands' },
  { href: '/portfolio', label: 'Portfolio and case studies' },
  { href: '/about', label: 'About the studio' },
  { href: '/contact', label: 'Book a free 30-minute call' },
];

interface BlogPageProps {
  searchParams: Promise<{ page?: string }>;
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const params = await searchParams;
  const currentPage = Math.max(1, parseInt(params.page || '1', 10) || 1);
  const { posts, total, perPage } = await getBlogPostsPaginated(currentPage);
  const totalPages = Math.max(1, Math.ceil(total / perPage));

  // Derive the nav from categories that actually have posts, so no pill links to a 404.
  const allCategories = await getAllCategories();
  const categories = [
    { name: 'All', slug: 'all' },
    ...allCategories.map((name) => {
      const slug = slugifyTaxonomy(name);
      return { name: getCategoryContent(slug, name).label, slug };
    }),
  ];

  const featured = currentPage === 1 && posts.length > 0 ? posts[0] : null;
  const gridPosts = currentPage === 1 ? posts.slice(1) : posts;

  const formatDate = (d: string) =>
    new Date(d).toLocaleDateString('en-GB', { month: 'long', day: 'numeric', year: 'numeric' });
  const pageHref = (p: number) => (p === 1 ? '/blog' : `/blog?page=${p}`);
  const PILL = `inline-flex min-h-11 items-center px-5 rounded-full border text-sm font-medium transition-colors duration-300 ${FOCUS_RING}`;

  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'FormiqStudio Blog',
    description: 'Practical guides on web development, Shopify, SEO and digital marketing from the FormiqStudio team.',
    url: `${SEO_CONSTANTS.SITE_URL}/blog`,
    publisher: { '@type': 'Organization', name: SEO_CONSTANTS.SITE_NAME, url: SEO_CONSTANTS.SITE_URL },
    blogPost: posts.slice(0, 10).map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      url: `${SEO_CONSTANTS.SITE_URL}/blog/${post.slug}`,
      datePublished: post.date,
      dateModified: post.updated ?? post.date,
      author: { '@type': 'Person', name: post.author.name },
    })),
  };

  return (
    <div className="bg-background text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdProps(blogSchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdProps(generateFAQStructuredData(HUB_FAQS))} />
      <PageHeader
        eyebrow="(01) Journal"
        title={<>Notes on building for <span className="text-primary">growth</span></>}
        intro="Practical guides on web development, Shopify, SEO and digital marketing, written by the people who do the work."
      >
        <nav aria-label="Blog categories" className="mt-10 flex flex-wrap gap-2">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={category.slug === 'all' ? '/blog' : `/blog/category/${category.slug}`}
              aria-current={category.slug === 'all' ? 'page' : undefined}
              className={`${PILL} ${category.slug === 'all' ? 'bg-foreground text-background border-foreground' : 'border-border hover:border-foreground/40'}`}
            >
              {category.name}
            </Link>
          ))}
        </nav>
      </PageHeader>

      <div className={`${CONTAINER} pb-20 sm:pb-28 lg:pb-32`}>
        {posts.length === 0 && (
          <p className="py-20 text-lg text-muted-foreground">No blog posts yet. Check back soon!</p>
        )}

        {featured && (
          <Link href={`/blog/${featured.slug}`} className={`group grid gap-6 lg:grid-cols-12 lg:gap-12 lg:items-center mb-16 sm:mb-24 rounded-[22px] ${FOCUS_RING}`}>
            <div className="relative aspect-[16/10] overflow-hidden rounded-[22px] border border-border bg-muted lg:col-span-7">
              <Image
                src={featured.coverImage}
                alt={featured.title}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.03]"
              />
            </div>
            <div className="lg:col-span-5">
              <p className={EYEBROW}>
                {featured.category} <span aria-hidden="true">·</span> {formatDate(featured.date)}
              </p>
              <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.02] tracking-[-0.04em]">
                {featured.title}
              </h2>
              <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">{featured.excerpt}</p>
              <p className="mt-6 text-sm text-muted-foreground">
                <span className="text-foreground font-medium">{featured.author.name}</span>
                {featured.author.role && <> · {featured.author.role}</>}
              </p>
            </div>
          </Link>
        )}

        {gridPosts.length > 0 && (
          <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 border-t border-border pt-12 sm:pt-16">
            {gridPosts.map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`} className={`group block rounded-[22px] ${FOCUS_RING}`}>
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[22px] border border-border bg-muted">
                    <Image
                      src={post.coverImage}
                      alt={post.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className={`${EYEBROW} mt-5`}>
                    {post.category} <span aria-hidden="true">·</span> {formatDate(post.date)}
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-[-0.035em]">
                    <span className="link-draw">{post.title}</span>
                  </h3>
                  <p className="mt-3 text-base text-muted-foreground line-clamp-3">{post.excerpt}</p>
                  <p className="mt-4 text-sm text-muted-foreground">{post.author.name}</p>
                </Link>
              </li>
            ))}
          </ul>
        )}

        {totalPages > 1 && (
          <nav aria-label="Blog pagination" className="mt-16 sm:mt-20 pt-8 border-t border-border flex flex-wrap items-center justify-between gap-4">
            {currentPage > 1 ? (
              <Link href={pageHref(currentPage - 1)} className={`${PILL} gap-1 border-border hover:border-foreground/40`}>
                <ChevronLeft className="w-4 h-4" aria-hidden="true" /> Previous
              </Link>
            ) : (
              <span className={`${PILL} gap-1 border-border text-muted-foreground opacity-50`} aria-disabled="true">
                <ChevronLeft className="w-4 h-4" aria-hidden="true" /> Previous
              </span>
            )}

            <div className="flex flex-wrap items-center gap-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .filter(p => p === 1 || p === totalPages || Math.abs(p - currentPage) <= 1)
                .reduce<(number | 'ellipsis')[]>((acc, p, idx, arr) => {
                  if (idx > 0 && p - (arr[idx - 1]) > 1) acc.push('ellipsis');
                  acc.push(p);
                  return acc;
                }, [])
                .map((item, idx) =>
                  item === 'ellipsis' ? (
                    <span key={`e-${idx}`} className="px-2 text-muted-foreground">…</span>
                  ) : (
                    <Link
                      key={item}
                      href={pageHref(item)}
                      aria-current={item === currentPage ? 'page' : undefined}
                      className={`${PILL} min-w-11 justify-center px-3 ${
                        item === currentPage ? 'bg-foreground text-background border-foreground' : 'border-border hover:border-foreground/40'
                      }`}
                    >
                      {item}
                    </Link>
                  )
                )}
            </div>

            {currentPage < totalPages ? (
              <Link href={pageHref(currentPage + 1)} className={`${PILL} gap-1 border-border hover:border-foreground/40`}>
                Next <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            ) : (
              <span className={`${PILL} gap-1 border-border text-muted-foreground opacity-50`} aria-disabled="true">
                Next <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </span>
            )}
          </nav>
        )}

        {total > 0 && (
          <p className={`${EYEBROW} mt-6`}>
            Showing {(currentPage - 1) * perPage + 1}–{Math.min(currentPage * perPage, total)} of {total} posts
          </p>
        )}
      </div>

      <section className={`border-t border-border ${SECTION_Y}`}>
        <div className={CONTAINER}>
          <p className={`${EYEBROW} mb-10 sm:mb-14`}>(02) About the journal</p>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
            <div className="space-y-14 sm:space-y-16 lg:col-span-8">
              {HUB_SECTIONS.map((section) => (
                <SeoSectionBlock key={section.heading} section={section} />
              ))}
              <SeoFaqBlock faqs={HUB_FAQS} />
            </div>
            <aside className="lg:col-span-3 lg:col-start-10">
              <SeoRelatedLinks links={HUB_RELATED} />
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
