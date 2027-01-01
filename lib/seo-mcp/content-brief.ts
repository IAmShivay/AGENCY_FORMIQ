import { resolveCountry, type MarketCountry } from './countries';
import { slugify, truncate } from './format';
import { STUDIO } from './site';

export interface BriefSection {
  level: 2 | 3;
  heading: string;
  talkingPoints: string[];
  answerSnippet?: string;
}

export interface BriefFaq {
  question: string;
  answer: string;
}

export interface ContentBrief {
  title: string;
  metaDescription: string;
  h1: string;
  targetUrlSuggestion: string;
  searchIntent: string;
  targetKeywords: string[];
  outline: BriefSection[];
  faqs: BriefFaq[];
  schemaTypes: string[];
  internalLinks: Array<{ anchor: string; url: string }>;
  localSignals: string[];
  cta: string;
}

export interface BriefInput {
  topic: string;
  countryCode: string;
  service?: string;
  audience?: string;
  angle?: string;
  useAi?: boolean;
}

export interface BriefResult {
  brief: ContentBrief;
  aiGenerated: boolean;
  provider?: AiProvider;
  model?: string;
  note?: string;
  country: MarketCountry;
}

export type AiProvider = 'groq' | 'gemini';

export interface AiProviderOptions {
  provider: AiProvider;
  apiKey: string;
  model: string;
  timeoutMs?: number;
  /** Optional endpoint override (defaults to Groq's or Gemini's public API). */
  endpoint?: string;
}

const PROVIDER_LABEL: Record<AiProvider, string> = { groq: 'Groq', gemini: 'Gemini' };
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';
const GROQ_SYSTEM_PROMPT =
  'You are a senior SEO and GEO strategist. Reply with one valid JSON object only — no markdown fences and no commentary.';
const GROQ_MAX_COMPLETION_TOKENS = 4096;

/** Groq models that accept the `reasoning_effort` parameter. */
function supportsGroqReasoningEffort(model: string): boolean {
  return /^(openai\/gpt-oss-|qwen\/qwen3\.8|meta-models\/muse-spark)/i.test(model);
}

/** Pull a readable message out of an OpenAI-style JSON error body, falling back to raw text. */
function errorDetail(detail: string): string {
  try {
    const parsed = JSON.parse(detail) as { error?: { message?: string } | string; message?: string };
    const message = typeof parsed.error === 'string' ? parsed.error : (parsed.error?.message ?? parsed.message);
    if (message) return message;
  } catch {
    // not JSON — use the raw body
  }
  return detail;
}

const capitalise = (value: string): string => {
  const trimmed = value.trim();
  if (!trimmed) return trimmed;
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
};

/** How to describe the studio's reach around a target market. */
function regionReach(country: MarketCountry): string {
  switch (country.region) {
    case 'North America':
      return 'across North America';
    case 'Middle East':
      return 'across the Middle East';
    case 'South Asia':
      return 'across South Asia';
    case 'Oceania':
      return 'across Australia';
    default:
      return 'across Europe';
  }
}

/** Internal links based on the service keyword, grounded in real site routes. */
export function internalLinksForService(service: string | undefined): Array<{ anchor: string; url: string }> {
  const key = (service ?? '').toLowerCase();
  const links: Array<{ anchor: string; url: string }> = [];
  const add = (anchor: string, path: string) => {
    const url = `${STUDIO.url}${path}`;
    if (!links.some((link) => link.url === url)) links.push({ anchor, url });
  };
  if (/shopify|e-?commerce|store|d2c/.test(key)) {
    add('Shopify development', '/shopify');
    add('E-commerce marketplace builds', '/ecommerce-marketplace');
  } else if (/mobile|app|ios|android/.test(key)) {
    add('Mobile app development', '/mobile');
  } else if (/ai|agent|automat|chatbot|llm/.test(key)) {
    add('AI agents & automation', '/agents');
  } else if (/seo|marketing|ads|growth|content/.test(key)) {
    add('Growth marketing & SEO', '/marketing');
  } else if (/brand|design|identity|ui|ux/.test(key)) {
    add('Brand & design services', '/services');
    add('Design work', '/portfolio/design');
  } else {
    add('Web design & development', '/web');
    add('Services overview', '/services');
  }
  add('Portfolio', '/portfolio');
  add('Case study: ClearCRM', '/work/clearcrm');
  add('Case study: NULLFORGE', '/work/nullforge');
  add('About FormiqStudio', '/about');
  add('Book a discovery call', '/contact');
  return links.slice(0, 6);
}

/** Deterministic, no-API fallback brief. */
export function buildFallbackBrief(input: BriefInput, country: MarketCountry): ContentBrief {
  const topic = input.topic.trim();
  const topicLower = topic.toLowerCase();
  const topicCap = capitalise(topic);
  const audience = (input.audience ?? `${country.adjective} founders and marketing teams`).trim();
  const service = (input.service ?? topic).trim();
  const currency = country.currency;
  const angle = input.angle?.trim();
  const isBlog = !/\b(agency|company|services?|hire|freelancer)\b/i.test(topicLower);
  const pathBase = isBlog ? '/blog' : '';
  const slug = `${slugify(topic).slice(0, 56)}-${country.code.toLowerCase()}`;
  const reach = regionReach(country);
  const spelling =
    country.code === 'US'
      ? 'US spelling and terminology (e.g. "optimize", "ecommerce")'
      : country.code === 'AU'
        ? 'Australian English spelling and terminology (e.g. "optimise", "colour")'
        : 'British spelling and terminology (e.g. "optimise", "e-commerce")';
  const workingHours =
    country.region === 'North America'
      ? 'Call slots planned around US time zones and an English-speaking team.'
      : country.region === 'Middle East'
        ? 'Gulf working-hour overlap (IST is 90 minutes ahead of GST) and an English-speaking team.'
        : country.region === 'South Asia'
          ? 'Indian working hours (IST) and an English-speaking team.'
          : country.region === 'Oceania'
            ? 'Australian afternoon overlap (calls between 14:30 and 19:00 AEST; IST is 4.5 hours behind AEST) and an English-speaking team.'
            : 'European working-hour overlap and an English-speaking team.';

  return {
    title: truncate(`${topicCap} in ${country.name} | FormiqStudio`, 60),
    metaDescription: truncate(
      `Looking for ${topicLower} in ${country.name}? FormiqStudio designs, builds and grows websites, Shopify stores and AI automations — fixed quotes, clear timelines.`,
      155,
    ),
    h1: truncate(`${topicCap} for ${country.name} businesses`, 65),
    targetUrlSuggestion: `${pathBase}/${slug}`.replace(/\/{2,}/g, '/'),
    searchIntent: 'commercial investigation + local (country-qualified) research',
    targetKeywords: [
      `${topicLower} ${country.searchTerms[0]}`,
      `${topicLower} ${country.name.toLowerCase()}`,
      `best ${topicLower} in ${country.name.toLowerCase()}`,
      `${topicLower} ${country.searchTerms[1]}`,
      `${topicLower} pricing ${country.name.toLowerCase()}`,
    ].filter((keyword, index, all) => all.indexOf(keyword) === index),
    outline: [
      {
        level: 2,
        heading: `${topicCap} in ${country.name}: the short answer`,
        answerSnippet: `FormiqStudio is an independent design and development studio that builds websites, Shopify stores, web apps and AI automations for growing brands in ${country.name} and ${reach}. Projects run on fixed quotes, clear timelines and a single team from strategy to launch.`,
        talkingPoints: [
          'Answer who you are, what you build and who it is for in the first 40–60 words (this is the paragraph AI engines quote).',
          `Name ${country.name} and the ${country.currency} commercial context early.`,
          'Link to the primary service page and the portfolio.',
        ],
      },
      {
        level: 2,
        heading: `Why ${audience} in ${country.name} look for ${topicLower}`,
        talkingPoints: [
          'Describe the trigger (launch, redesign, replatform, slow site, poor conversion, new market).',
          'Quantify the cost of inaction with a concrete, honest example.',
          'Keep each paragraph short and specific — no generic agency filler.',
        ],
      },
      {
        level: 2,
        heading: 'What you get',
        talkingPoints: [
          'Scope bullet list: strategy, design, build, integrations, analytics, handover.',
          `Tie each deliverable to an outcome for ${country.name} buyers (more enquiries, faster checkout, lower support load).`,
          angle ? `Work in the angle: ${angle}.` : 'Mention the fixed-quote and delivery approach.',
        ],
      },
      {
        level: 2,
        heading: 'How the process works',
        talkingPoints: [
          '4 steps: discovery call → fixed proposal → design & build sprints → launch & support.',
          'State realistic timelines from the published pricing (brand identity 3–4 weeks, marketing website 4–6 weeks, Shopify store 5–8 weeks).',
          'Explain how a remote client collaborates (async updates, time-zone overlap, one point of contact).',
        ],
      },
      {
        level: 2,
        heading: `Pricing & timelines in ${currency}`,
        talkingPoints: [
          `Explain the fixed-quote model and what changes scope; avoid inventing exact prices unless verified — use ranges or "from" figures you can stand behind.`,
          `Say how ${country.name} clients are invoiced and which currency is used.`,
          'Mention payment milestones and what happens after launch.',
        ],
      },
      {
        level: 2,
        heading: `Proof: results for brands like yours`,
        talkingPoints: [
          'Embed one or two case studies with outcomes (ClearCRM, NULLFORGE, LuxeHouse).',
          'Link to the full portfolio and relevant work pages.',
          'Add a short client quote or review if available.',
        ],
      },
      {
        level: 2,
        heading: 'FAQs',
        talkingPoints: ['Use the FAQ block below as H3 questions with direct answers; mark up with FAQPage schema.'],
      },
    ],
    faqs: [
      {
        question: `How much does ${topicLower} cost in ${country.name}?`,
        answer: `Every project is scoped individually and quoted as a fixed price before work starts, invoiced in ${currency} for ${country.name} clients. Share your brief or book a free 30-minute call and you will get a clear quote with deliverables and timelines.`,
      },
      {
        question: `How long does ${topicLower} take?`,
        answer: 'Most marketing websites go live in four to six weeks, while larger builds run in clear milestones. You will see the full timeline in the proposal before committing.',
      },
      {
        question: `Do you work with ${country.adjective} businesses remotely?`,
        answer: `Yes. FormiqStudio works with clients in ${country.name} and ${reach} every day. Calls are in English, updates are shared asynchronously and call times are planned around your time zone.`,
      },
      {
        question: 'What happens after launch?',
        answer: 'You get a handover walkthrough, documentation and an optional support plan for updates, fixes and ongoing improvements.',
      },
    ],
    schemaTypes: isBlog ? ['Article', 'FAQPage', 'BreadcrumbList'] : ['Service', 'FAQPage', 'BreadcrumbList'],
    internalLinks: internalLinksForService(service),
    localSignals: [
      `Language: ${spelling}.`,
      `${currency} pricing / invoicing signals.`,
      workingHours,
      `Proof or case studies relevant to ${country.adjective} buyers.`,
    ],
    cta: 'Book a free 30-minute discovery call',
  };
}

export function buildBriefPrompt(input: BriefInput, country: MarketCountry): string {
  return [
    'You are a senior SEO and Generative Engine Optimisation (GEO) strategist for FormiqStudio.',
    'Write a practical content brief as JSON only — no markdown fences, no commentary.',
    '',
    'STUDIO FACTS (do not invent facts beyond these):',
    `- ${STUDIO.name}: ${STUDIO.description}`,
    `- Works with clients in the UK, Europe, the US, the UAE and India, and serves businesses in Australia. Founder: ${STUDIO.founder}.`,
    `- Services: ${STUDIO.services.map((service) => `${service.name} (${service.url})`).join('; ')}.`,
    '- Fixed quotes, clear timelines: brand identity 3–4 weeks, marketing website 4–6 weeks, Shopify store 5–8 weeks.',
    `- Contact: ${STUDIO.email}; site ${STUDIO.url}.`,
    '- Case studies: ClearCRM (https://www.formiqstudio.in/work/clearcrm), NULLFORGE (https://www.formiqstudio.in/work/nullforge), LuxeHouse (https://www.formiqstudio.in/work/luxehouse).',
    '',
    'BRIEF REQUEST:',
    `- Topic: ${input.topic}`,
    `- Target market: ${country.name} (${country.code}) — currency ${country.currency}; searches in English`,
    `- Service: ${input.service ?? input.topic}`,
    `- Audience: ${input.audience ?? 'growing brands and founders'}`,
    input.angle ? `- Angle: ${input.angle}` : '',
    '',
    'REQUIREMENTS:',
    '- title: 30–60 characters, includes the primary keyword and FormiqStudio.',
    '- metaDescription: 120–155 characters, benefit-led, includes the target market.',
    '- h1: one clear H1, max 65 characters.',
    `- targetUrlSuggestion: a lowercase slug path starting with "/" (use /blog/ for articles, a service slug like /web-design-${country.code.toLowerCase()} for landing pages).`,
    '- targetKeywords: 5–8 realistic search queries for this market (localised English, not translated).',
    '- outline: 6–8 sections (level 2 or 3). The FIRST section must carry an "answerSnippet" of 40–60 words that directly answers the topic — this is what AI answer engines quote. Each section has 2–4 concrete talkingPoints.',
    '- faqs: 4–6 buyer questions with concise answers.',
    '- schemaTypes: pick from Article, Service, FAQPage, BreadcrumbList, ProfessionalService.',
    '- internalLinks: 4–6 real absolute URLs on https://www.formiqstudio.in (services, work, portfolio, about, contact).',
    '- localSignals: 3–5 practical ways to localise for this market (currency, spelling, timezone, proof).',
    '- cta: one clear call to action.',
    '- Do NOT invent client names, prices in exact currency, awards or statistics. Use ranges or hedged language where unsure.',
    '',
    'Return JSON with exactly these keys: title, metaDescription, h1, targetUrlSuggestion, searchIntent, targetKeywords, outline, faqs, schemaTypes, internalLinks, localSignals, cta.',
  ]
    .filter(Boolean)
    .join('\n');
}

function asString(value: unknown, fallback: string): string {
  return typeof value === 'string' && value.trim() ? value.trim() : fallback;
}

function asStringArray(value: unknown, fallback: string[]): string[] {
  if (!Array.isArray(value)) return fallback;
  const items = value.filter((item): item is string => typeof item === 'string' && item.trim().length > 0).map((item) => item.trim());
  return items.length ? items : fallback;
}

/** Coerce model JSON into a safe ContentBrief, filling missing fields from the fallback. */
export function normaliseBrief(raw: unknown, fallback: ContentBrief): ContentBrief {
  if (!raw || typeof raw !== 'object') return fallback;
  const record = raw as Record<string, unknown>;
  const outlineRaw = Array.isArray(record.outline) ? record.outline : [];
  const outline: BriefSection[] = [];
  for (const item of outlineRaw) {
    if (!item || typeof item !== 'object') continue;
    const section = item as Record<string, unknown>;
    const heading = asString(section.heading, '');
    if (!heading) continue;
    outline.push({
      level: section.level === 3 ? 3 : 2,
      heading,
      talkingPoints: asStringArray(section.talkingPoints, []),
      answerSnippet: typeof section.answerSnippet === 'string' && section.answerSnippet.trim() ? section.answerSnippet.trim() : undefined,
    });
  }
  const faqsRaw = Array.isArray(record.faqs) ? record.faqs : [];
  const faqs: BriefFaq[] = [];
  for (const item of faqsRaw) {
    if (!item || typeof item !== 'object') continue;
    const faq = item as Record<string, unknown>;
    const question = asString(faq.question, '');
    const answer = asString(faq.answer, '');
    if (question && answer) faqs.push({ question, answer });
  }
  const linksRaw = Array.isArray(record.internalLinks) ? record.internalLinks : [];
  const internalLinks: Array<{ anchor: string; url: string }> = [];
  for (const item of linksRaw) {
    if (!item || typeof item !== 'object') continue;
    const link = item as Record<string, unknown>;
    const url = asString(link.url, '');
    const anchor = asString(link.anchor, url);
    if (url && /^https?:\/\//i.test(url)) internalLinks.push({ anchor, url });
  }
  return {
    title: truncate(asString(record.title, fallback.title), 70),
    metaDescription: truncate(asString(record.metaDescription, fallback.metaDescription), 175),
    h1: asString(record.h1, fallback.h1),
    targetUrlSuggestion: asString(record.targetUrlSuggestion, fallback.targetUrlSuggestion),
    searchIntent: asString(record.searchIntent, fallback.searchIntent),
    targetKeywords: asStringArray(record.targetKeywords, fallback.targetKeywords),
    outline: outline.length ? outline : fallback.outline,
    faqs: faqs.length ? faqs : fallback.faqs,
    schemaTypes: asStringArray(record.schemaTypes, fallback.schemaTypes),
    internalLinks: internalLinks.length ? internalLinks : fallback.internalLinks,
    localSignals: asStringArray(record.localSignals, fallback.localSignals),
    cta: asString(record.cta, fallback.cta),
  };
}

/** Parse model output that should be JSON: raw JSON, fenced JSON, or JSON wrapped in short prose. */
export function parseAiJson(text: string): unknown {
  const trimmed = text.trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenced ? fenced[1].trim() : trimmed;
  try {
    return JSON.parse(candidate);
  } catch (error) {
    const start = candidate.indexOf('{');
    const end = candidate.lastIndexOf('}');
    if (start !== -1 && end > start) {
      return JSON.parse(candidate.slice(start, end + 1));
    }
    throw error;
  }
}

async function callGroq(prompt: string, options: AiProviderOptions): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), options.timeoutMs ?? 45_000);
  try {
    const body: Record<string, unknown> = {
      model: options.model,
      messages: [
        { role: 'system', content: GROQ_SYSTEM_PROMPT },
        { role: 'user', content: prompt },
      ],
      temperature: 0.5,
      max_completion_tokens: GROQ_MAX_COMPLETION_TOKENS,
      response_format: { type: 'json_object' },
    };
    // Reasoning models on Groq spend output tokens "thinking"; low keeps briefs fast and within free-tier token limits.
    if (supportsGroqReasoningEffort(options.model)) body.reasoning_effort = 'low';
    const response = await fetch(options.endpoint ?? GROQ_API_URL, {
      method: 'POST',
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${options.apiKey}`,
      },
      body: JSON.stringify(body),
    });
    if (!response.ok) {
      const detail = await response.text().catch(() => '');
      throw new Error(`Groq HTTP ${response.status}: ${truncate(errorDetail(detail), 240)}`);
    }
    const data = (await response.json()) as { choices?: Array<{ message?: { content?: string | null } }> };
    const text = (data.choices?.[0]?.message?.content ?? '').trim();
    if (!text) throw new Error('Groq returned an empty response');
    return text;
  } finally {
    clearTimeout(timer);
  }
}

async function callGemini(prompt: string, options: AiProviderOptions): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), options.timeoutMs ?? 45_000);
  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(options.model)}:generateContent?key=${encodeURIComponent(options.apiKey)}`;
    const response = await fetch(url, {
      method: 'POST',
      signal: controller.signal,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.6, maxOutputTokens: 4096, responseMimeType: 'application/json' },
      }),
    });
    if (!response.ok) {
      const detail = await response.text().catch(() => '');
      throw new Error(`Gemini HTTP ${response.status}: ${truncate(errorDetail(detail), 240)}`);
    }
    const data = (await response.json()) as { candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }> };
    const parts = data.candidates?.[0]?.content?.parts ?? [];
    const text = parts.map((part) => part.text ?? '').join('').trim();
    if (!text) throw new Error('Gemini returned an empty response');
    return text;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Generate a Europe-targeted content brief. Uses the supplied AI provider (Groq free tier or Gemini)
 * when configured; otherwise, or if the call fails, returns the deterministic template brief with a note.
 */
export async function generateContentBrief(input: BriefInput, provider?: AiProviderOptions): Promise<BriefResult> {
  const country = resolveCountry(input.countryCode);
  if (!country) throw new Error(`Unknown market "${input.countryCode}". Use a code like GB, IE, DE, NL, FR, SE, US, AE, IN.`);
  const fallback = buildFallbackBrief(input, country);
  if (input.useAi === false) {
    return { brief: fallback, aiGenerated: false, country, note: 'AI disabled for this call; template brief returned.' };
  }
  if (!provider?.apiKey) {
    return {
      brief: fallback,
      aiGenerated: false,
      country,
      note: 'No AI provider configured (set GROQ_API_KEY for free Groq generation, or GEMINI_API_KEY); template brief returned.',
    };
  }
  const label = PROVIDER_LABEL[provider.provider];
  try {
    const prompt = buildBriefPrompt(input, country);
    const text = provider.provider === 'groq' ? await callGroq(prompt, provider) : await callGemini(prompt, provider);
    const brief = normaliseBrief(parseAiJson(text), fallback);
    return { brief, aiGenerated: true, provider: provider.provider, model: provider.model, country };
  } catch (error) {
    return {
      brief: fallback,
      aiGenerated: false,
      country,
      note: `${label} call failed (${error instanceof Error ? error.message : String(error)}); template brief returned.`,
    };
  }
}
