import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { getBlogPostsByTag, getAllTags, slugifyTaxonomy, type BlogPost } from '@/lib/blog';
import { SEO_CONSTANTS, fitMetaDescription, fitTitleWithBrand } from '@/lib/seo';
import { getTagContent, titleCaseSlug } from '@/content/seo/taxonomy-content';
import PageHeader from '@/components/studio/PageHeader';
import { BTN_PRIMARY, CONTAINER, EYEBROW, FOCUS_RING } from '@/components/studio/ui';
import { SeoRelatedLinks, SeoSectionBlock, jsonLdProps } from '@/components/seo/PageSeoContent';
import PostGrid from '../../components/PostGrid';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const SMALL_WORDS = new Set(['a', 'an', 'and', 'as', 'at', 'but', 'by', 'for', 'from', 'in', 'into', 'of', 'on', 'onto', 'or', 'over', 'the', 'to', 'vs', 'with']);

/** Turns a raw tag ("local SEO", "Facebook ads", "e-commerce") into a tidy title ("Local SEO", "Facebook Ads", "E-commerce"). */
function tidyTagLabel(raw: string): string {
  const words = raw.trim().split(/\s+/).filter(Boolean);
  return words
    .map((word, index) => {
      // Keep acronyms and internal capitals as written: SEO, VAT, WhatsApp, iDEAL.
      if (/[A-Z]/.test(word.slice(1))) return word;
      const lower = word.toLowerCase();
      if (index > 0 && SMALL_WORDS.has(lower)) return lower;
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join(' ');
}

function resolveTagDisplay(tagSlug: string, posts: BlogPost[]): string {
  const targetSlug = slugifyTaxonomy(tagSlug);
  const matched = posts[0]?.tags.find((t) => slugifyTaxonomy(t) === targetSlug);
  return tidyTagLabel(matched || titleCaseSlug(targetSlug));
}

export async function generateStaticParams(): Promise<{ tag: string }[]> {
  const tags = await getAllTags();
  return tags.map((tag: string) => ({ tag: slugifyTaxonomy(tag) }));
}

export async function generateMetadata(props: { params: Promise<{ tag: string }> }): Promise<Metadata> {
  const params = await props.params;
  const tag = params.tag;

  const posts = await getBlogPostsByTag(tag);
  if (posts.length === 0) {
    notFound();
  }

  const label = resolveTagDisplay(tag, posts);
  const canonicalUrl = `${SEO_CONSTANTS.SITE_URL}/blog/tag/${tag}`;
  const title = fitTitleWithBrand(`${label} articles & guides`);
  const description = fitMetaDescription(
    `${label} articles and guides from FormiqStudio: practical advice for growing businesses, with real numbers, honest timelines and no jargon.`,
  );

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: canonicalUrl },
    // Tags with only one post are thin archives: keep them crawlable but out of the index.
    robots: posts.length < 2 ? { index: false, follow: true } : undefined,
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SEO_CONSTANTS.SITE_NAME,
      images: [{ url: '/images/blog/og-image.jpg', width: 1200, height: 630, alt: `${label} articles on the FormiqStudio blog` }],
      locale: 'en_GB',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/images/blog/og-image.jpg'],
    },
  };
}

export default async function TagPage(props: { params: Promise<{ tag: string }> }) {
  const params = await props.params;
  const tag = params.tag;

  const posts = await getBlogPostsByTag(tag);
  if (posts.length === 0) {
    notFound();
  }

  const label = resolveTagDisplay(tag, posts);
  const content = getTagContent(tag, label);
  const url = `${SEO_CONSTANTS.SITE_URL}/blog/tag/${tag}`;
  const structured = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: `${content.label} articles`,
      description: content.intro,
      url,
      isPartOf: { '@type': 'Blog', name: 'FormiqStudio Blog', url: `${SEO_CONSTANTS.SITE_URL}/blog` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SEO_CONSTANTS.SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SEO_CONSTANTS.SITE_URL}/blog` },
        { '@type': 'ListItem', position: 3, name: content.label, item: url },
      ],
    },
  ];

  return (
    <div className="bg-background text-foreground">
      {structured.map((data, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={jsonLdProps(data)} />
      ))}
      <PageHeader
        eyebrow="(02) Journal / Tag"
        title={<><span className="text-primary">#</span>{content.label}</>}
        intro={content.intro}
      />

      <div className={`${CONTAINER} pb-20 sm:pb-28 lg:pb-32`}>
        <div className="border-t border-border pt-12 sm:pt-16">
          <PostGrid posts={posts} />
        </div>

        <section className="mt-16 border-t border-border pt-14 sm:mt-24 sm:pt-16">
          <p className={`${EYEBROW} mb-10`}>About this topic</p>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="space-y-12 lg:col-span-8">
              {content.sections.map((section) => (
                <SeoSectionBlock key={section.heading} section={section} />
              ))}
            </div>
            <aside className="lg:col-span-3 lg:col-start-10">
              <SeoRelatedLinks links={content.related} />
            </aside>
          </div>
        </section>

        <div className="mt-14">
          <Link href="/blog" className={`${BTN_PRIMARY} ${FOCUS_RING}`}>
            View all articles
            <ArrowRight className="w-4 h-4 transition-transform duration-500 group-hover/cta:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
