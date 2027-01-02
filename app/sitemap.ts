import { CAREERS_ROUTE, getOpenRoles, roleHref } from '@/lib/careers';
import { SECTIONS, caseHref, loadSection, type SectionKey } from '@/lib/portfolio-cases';
import { MetadataRoute } from 'next';
import { getBlogPosts, getIndexableTags, getAllCategories, slugifyTaxonomy } from '@/lib/blog';
import { DEAD_PUBLIC_ROUTES, matchesPathPrefix } from '@/lib/route-config';
import { SEO_CONSTANTS } from '@/lib/seo';
import { WORK, WORK_ROUTE } from '@/lib/work';
import { MARKET_PAGES } from '@/content/seo/market-pages';

const STATIC_PAGES_LAST_MODIFIED = new Date('2027-01-01');
// Native-language market pages were first published on 2027-01-02 (Wave 1).
const NATIVE_MARKET_PAGES_LAST_MODIFIED = new Date('2027-01-02');

function isDeadRoute(url: string): boolean {
  return matchesPathPrefix(new URL(url).pathname, DEAD_PUBLIC_ROUTES);
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SEO_CONSTANTS.SITE_URL;

  // Dynamic blog pages. Authors publish in code or in the CMS, so the newest post sets
  // the lastmod date for /blog and the taxonomy archives.
  let blogPages: MetadataRoute.Sitemap = [];
  let tagPages: MetadataRoute.Sitemap = [];
  let categoryPages: MetadataRoute.Sitemap = [];
  let blogLastModified = STATIC_PAGES_LAST_MODIFIED;
  // Tag and category archive copy can be updated without a new post, so keep their
  // lastmod at least as recent as the static content date.
  let taxonomyLastModified = STATIC_PAGES_LAST_MODIFIED;

  try {
    const posts = await getBlogPosts();
    if (posts.length > 0) {
      blogLastModified = new Date(posts[0].updated || posts[0].date);
      if (blogLastModified > taxonomyLastModified) taxonomyLastModified = blogLastModified;
    }
    blogPages = posts.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: new Date(post.updated || post.date),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }));

    // Only tags with two or more posts are indexable and listed here; single-post tags are noindex.
    const tags = await getIndexableTags();
    tagPages = tags.map((tag) => ({
      url: `${baseUrl}/blog/tag/${slugifyTaxonomy(tag)}`,
      lastModified: taxonomyLastModified,
      changeFrequency: 'weekly' as const,
      priority: 0.5,
    }));

    const categories = await getAllCategories();
    categoryPages = categories.map((category) => ({
      url: `${baseUrl}/blog/category/${slugifyTaxonomy(category)}`,
      lastModified: taxonomyLastModified,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    }));
  } catch (error) {
    console.error('Error fetching blog data for sitemap:', error);
  }

  // Static pages — priority tuned for search & AI discovery. Primary pages come first.
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: STATIC_PAGES_LAST_MODIFIED,
      changeFrequency: 'daily' as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: STATIC_PAGES_LAST_MODIFIED,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: STATIC_PAGES_LAST_MODIFIED,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/portfolio`,
      lastModified: STATIC_PAGES_LAST_MODIFIED,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    ...WORK.map((w) => ({
      url: `${baseUrl}${WORK_ROUTE}/${w.slug}`,
      lastModified: STATIC_PAGES_LAST_MODIFIED,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    // Market landing pages (Europe, Durgapur, Australia and native-language Wave 1 pages)
    ...Object.values(MARKET_PAGES).map((page) => ({
      url: `${baseUrl}${page.path}`,
      lastModified: page.lang ? NATIVE_MARKET_PAGES_LAST_MODIFIED : STATIC_PAGES_LAST_MODIFIED,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
    {
      url: `${baseUrl}${CAREERS_ROUTE}`,
      lastModified: STATIC_PAGES_LAST_MODIFIED,
      changeFrequency: 'weekly' as const,
      priority: 0.6,
    },
    // Portfolio sub-hubs — high value for AI/tech keyword discovery
    {
      url: `${baseUrl}/portfolio/websites`,
      lastModified: STATIC_PAGES_LAST_MODIFIED,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/portfolio/applications`,
      lastModified: STATIC_PAGES_LAST_MODIFIED,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/portfolio/creatives`,
      lastModified: STATIC_PAGES_LAST_MODIFIED,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/portfolio/ads-seo`,
      lastModified: STATIC_PAGES_LAST_MODIFIED,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/portfolio/design`,
      lastModified: STATIC_PAGES_LAST_MODIFIED,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: blogLastModified,
      changeFrequency: 'daily' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: STATIC_PAGES_LAST_MODIFIED,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/web`,
      lastModified: STATIC_PAGES_LAST_MODIFIED,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/mobile`,
      lastModified: STATIC_PAGES_LAST_MODIFIED,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/marketing`,
      lastModified: STATIC_PAGES_LAST_MODIFIED,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/shopify`,
      lastModified: STATIC_PAGES_LAST_MODIFIED,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/ecommerce-marketplace`,
      lastModified: STATIC_PAGES_LAST_MODIFIED,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/agents`,
      lastModified: STATIC_PAGES_LAST_MODIFIED,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/team`,
      lastModified: STATIC_PAGES_LAST_MODIFIED,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    },
    // /privacy and /terms stay crawlable and linked in the footer, but are left out of the
    // sitemap because they are legal reference pages rather than search targets.
  ];

  const [caseGroups, roles] = await Promise.all([
    Promise.all((Object.keys(SECTIONS) as SectionKey[]).map(loadSection)),
    getOpenRoles(),
  ]);
  const casePages: MetadataRoute.Sitemap = caseGroups.flat().map((item) => ({
    url: `${baseUrl}${caseHref(item)}`,
    lastModified: STATIC_PAGES_LAST_MODIFIED,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));
  const rolePages: MetadataRoute.Sitemap = roles.map((role) => ({
    url: `${baseUrl}${roleHref(role)}`,
    lastModified: new Date(role.updated_at ?? role.created_at),
    changeFrequency: 'weekly' as const,
    priority: 0.6,
  }));

  const seen = new Set<string>();
  return [
    ...staticPages,
    ...casePages,
    ...rolePages,
    ...categoryPages,
    ...blogPages,
    ...tagPages,
  ].filter((entry) => {
    if (isDeadRoute(entry.url) || seen.has(entry.url)) return false;
    seen.add(entry.url);
    return true;
  });
}
