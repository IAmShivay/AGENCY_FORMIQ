import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { getBlogPostsByCategory, getAllCategories, slugifyTaxonomy } from '@/lib/blog';
import { SEO_CONSTANTS, fitMetaDescription, fitTitleWithBrand } from '@/lib/seo';
import { getCategoryContent } from '@/content/seo/taxonomy-content';
import PageHeader from '@/components/studio/PageHeader';
import { CONTAINER, EYEBROW, FOCUS_RING } from '@/components/studio/ui';
import { SeoRelatedLinks, SeoSectionBlock, jsonLdProps } from '@/components/seo/PageSeoContent';
import PostGrid from '../../components/PostGrid';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function generateStaticParams(): Promise<{ category: string }[]> {
  const categories = await getAllCategories();
  return categories.map((category: string) => ({ category: slugifyTaxonomy(category) }));
}

export async function generateMetadata(props: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const params = await props.params;
  const category = params.category;

  const posts = await getBlogPostsByCategory(category);
  if (posts.length === 0) {
    notFound();
  }

  const content = getCategoryContent(category, posts[0].category);
  const canonicalUrl = `${SEO_CONSTANTS.SITE_URL}/blog/category/${category}`;
  const title = fitTitleWithBrand(`${content.label} articles`);
  const description = fitMetaDescription(
    `${content.label} articles and guides from FormiqStudio, written in plain English for business owners: practical advice, real numbers and clear timelines.`,
  );

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SEO_CONSTANTS.SITE_NAME,
      images: [{ url: '/images/blog/og-image.jpg', width: 1200, height: 630, alt: `${content.label} articles on the FormiqStudio blog` }],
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

export default async function CategoryPage(props: { params: Promise<{ category: string }> }) {
  const params = await props.params;
  const category = params.category;

  const posts = await getBlogPostsByCategory(category);
  if (posts.length === 0) {
    notFound();
  }

  const content = getCategoryContent(category, posts[0].category);
  const url = `${SEO_CONSTANTS.SITE_URL}/blog/category/${category}`;

  // Build the nav from categories that actually have posts, so no pill links to a 404.
  const allCategories = await getAllCategories();
  const categories = [
    { name: 'All', slug: 'all' },
    ...allCategories.map((name) => {
      const slug = slugifyTaxonomy(name);
      return { name: getCategoryContent(slug, name).label, slug };
    }),
  ];

  const structured = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: `${content.label} articles`,
      description: content.intro,
      url,
      isPartOf: { '@type': 'Blog', name: 'FormiqStudio Blog', url: `${SEO_CONSTANTS.SITE_URL}/blog` },
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: posts.slice(0, 10).map((post, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          url: `${SEO_CONSTANTS.SITE_URL}/blog/${post.slug}`,
          name: post.title,
        })),
      },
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
        eyebrow="(02) Journal / Category"
        title={<>{content.label} <span className="text-primary">articles</span></>}
        intro={content.intro}
      >
        <nav aria-label="Blog categories" className="mt-10 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={cat.slug === 'all' ? '/blog' : `/blog/category/${cat.slug}`}
              aria-current={cat.slug === category ? 'page' : undefined}
              className={`inline-flex min-h-11 items-center px-5 rounded-full border text-sm font-medium transition-colors duration-300 ${FOCUS_RING} ${
                cat.slug === category ? 'bg-foreground text-background border-foreground' : 'border-border hover:border-foreground/40'
              }`}
            >
              {cat.name}
            </Link>
          ))}
        </nav>
      </PageHeader>

      <div className={`${CONTAINER} pb-20 sm:pb-28 lg:pb-32`}>
        <div className="border-t border-border pt-12 sm:pt-16">
          <PostGrid posts={posts} />
        </div>

        <section className="mt-16 border-t border-border pt-14 sm:mt-24 sm:pt-16">
          <p className={`${EYEBROW} mb-10`}>About this category</p>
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
      </div>
    </div>
  );
}
