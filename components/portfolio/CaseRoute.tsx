import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CaseStudyTemplate from './CaseStudyTemplate';
import { SECTIONS, caseHref, loadCase, type SectionKey } from '@/lib/portfolio-cases';
import { SEO_CONSTANTS, fitMetaDescription, fitTitleWithBrand } from '@/lib/seo';

export type CaseParams = { params: Promise<{ id: string }> };

export async function caseMetadata(section: SectionKey, { params }: CaseParams): Promise<Metadata> {
  const found = await loadCase(section, (await params).id);
  if (!found) return {};
  const { item } = found;
  const url = `${SEO_CONSTANTS.SITE_URL}${caseHref(item)}`;
  // Fit the title into 30–60 chars and the description into 120–160 chars for search snippets.
  const title = fitTitleWithBrand(item.title, { descriptor: `${SECTIONS[section].label} case study` });
  const summary = item.summary.replace(/\s+/g, ' ').trim();
  // Short summaries (a single line, say) are expanded with the project name and section
  // rather than padding the same sentence twice.
  const description =
    summary.length >= 120
      ? fitMetaDescription(summary, { pad: ' A case study by FormiqStudio.' })
      : fitMetaDescription(
          `${summary.replace(/[.\s]+$/, '')}. ${item.title} is a ${SECTIONS[section].label.toLowerCase()} case study by FormiqStudio: the brief, the build and the outcome.`,
          { pad: ' Read the full case study.' },
        );
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { type: 'article', title, description, url, images: item.image ? [{ url: item.image, alt: item.title }] : undefined },
    twitter: { card: 'summary_large_image', title, description, images: item.image ? [item.image] : undefined },
  };
}

export default async function CaseRoute({ section, params }: { section: SectionKey } & CaseParams) {
  const found = await loadCase(section, (await params).id);
  if (!found) notFound();
  return <CaseStudyTemplate {...found} />;
}
