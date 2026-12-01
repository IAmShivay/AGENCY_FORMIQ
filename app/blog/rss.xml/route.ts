import { getBlogPosts } from '@/lib/blog';
import { SEO_CONSTANTS } from '@/lib/seo';

export const dynamic = 'force-dynamic';

const SITE_URL = SEO_CONSTANTS.SITE_URL;

export async function GET() {
  const posts = await getBlogPosts();

  const items = posts
    .slice(0, 20)
    .map(
      (post) => `
    <item>
      <title><![CDATA[${post.title}]]></title>
      <link>${SITE_URL}/blog/${post.slug}</link>
      <guid isPermaLink="true">${SITE_URL}/blog/${post.slug}</guid>
      <description><![CDATA[${post.excerpt}]]></description>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <category>${post.category}</category>
      <author>${post.author.name}</author>
      <enclosure url="${post.coverImage}" type="image/jpeg" />
    </item>`
    )
    .join('');

  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>FormiqStudio Blog</title>
    <link>${SITE_URL}/blog</link>
    <description>Insights on web development, digital marketing, and growing your local business online.</description>
    <language>en-in</language>
    <atom:link href="${SITE_URL}/blog/rss.xml" rel="self" type="application/rss+xml" />
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    ${items}
  </channel>
</rss>`;

  return new Response(feed, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
