/**
 * Regenerate public/llms.txt from the live site's sitemap (Europe-first).
 *
 *   npm run seo:llms
 *
 * Refuses to run on Vercel/CI without a writable repo — run locally, review the
 * diff, then commit public/llms.txt.
 */
import path from 'node:path';
import dotenv from 'dotenv';
import { getSeoMcpConfig } from '../lib/seo-mcp/config';
import { buildLlmsTxtDraft, writeLlmsTxtFile } from '../lib/seo-mcp/llms';

const repoRoot = path.resolve(path.dirname(process.argv[1] || '.'), '..');
dotenv.config({ path: path.join(repoRoot, '.env'), override: false });

async function main(): Promise<void> {
  const config = getSeoMcpConfig();
  console.log(`[seo:llms] drafting Europe-first llms.txt from ${config.siteUrl} ...`);
  const draft = await buildLlmsTxtDraft({
    siteUrl: config.siteUrl,
    siteName: config.siteName,
    focus: 'europe',
    maxPages: 24,
    timeoutMs: config.requestTimeoutMs,
    userAgent: config.userAgent,
  });
  const result = writeLlmsTxtFile(draft.markdown, repoRoot);
  console.log(
    `[seo:llms] source=${draft.source} sitemapUrls=${draft.sitemapUrlCount} pages=${draft.pagesUsed.length} sections=${
      draft.sections.map((entry) => `${entry.section}:${entry.count}`).join(', ') || 'services fallback'
    }`,
  );
  if (!result.written) {
    console.error(`[seo:llms] not written: ${result.reason}`);
    process.exit(1);
  }
  console.log(`[seo:llms] written: ${result.path} (${result.bytes} bytes) — review the diff, then deploy.`);
}

main().catch((error) => {
  console.error('[seo:llms] fatal:', error instanceof Error ? error.message : error);
  process.exit(1);
});
