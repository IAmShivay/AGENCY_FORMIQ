import { BOOKING_EVENT, BOOKING_SCHEDULE, BOOKING_SHOWCASE, BOOKING_SIGNATURE } from './constants';

export interface BookingEventDetails {
  name: string;
  email: string;
  start: Date;
  timezone?: string;
  notes?: string;
}

export const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export const formatTime = (date: Date, timeZone: string) =>
  new Intl.DateTimeFormat(BOOKING_EVENT.DATE_LOCALE, {
    timeZone,
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    timeZoneName: 'long',
  }).format(date);

export const safeFormatTime = (date: Date, timeZone: string) => {
  try {
    return formatTime(date, timeZone);
  } catch {
    return null;
  }
};

export const formatStudioTime = (date: Date) => formatTime(date, BOOKING_SCHEDULE.TIMEZONE);

const section = (heading: string, lines: string[]) =>
  `<b>${heading}</b><ul>${lines.map((line) => `<li>${line}</li>`).join('')}</ul>`;

const link = (href: string, label: string) => `<a href="${escapeHtml(href)}">${escapeHtml(label)}</a>`;

const showcaseLines = () => [
  ...BOOKING_SHOWCASE.CASES.map(
    (item) =>
      `${link(item.url, item.title)} <i>(${escapeHtml(item.status)})</i> — ${escapeHtml(item.summary)}`,
  ),
  link(BOOKING_SHOWCASE.PORTFOLIO.url, BOOKING_SHOWCASE.PORTFOLIO.label),
];

const detailLine = (label: string, value: string) => `<b>${label}:</b> ${value}`;

const socialLinksLine = () =>
  [...BOOKING_SHOWCASE.SOCIAL, ...BOOKING_SHOWCASE.POSTS]
    .map((item) => link(item.url, item.label))
    .join(' · ');

const signatureBlock = () =>
  [
    '—',
    `<b>${escapeHtml(BOOKING_SIGNATURE.NAME)}</b>`,
    escapeHtml(BOOKING_SIGNATURE.ROLE),
    `${link(BOOKING_SIGNATURE.WEBSITE_URL, BOOKING_SIGNATURE.WEBSITE_LABEL)} · ${link(`mailto:${BOOKING_SIGNATURE.EMAIL}`, BOOKING_SIGNATURE.EMAIL)}`,
    `Phone: ${link(BOOKING_SIGNATURE.PHONE_HREF, BOOKING_SIGNATURE.PHONE_DISPLAY)} · WhatsApp: ${link(BOOKING_SIGNATURE.WHATSAPP_URL, BOOKING_SIGNATURE.WHATSAPP_DISPLAY)}`,
    socialLinksLine(),
  ].join(BOOKING_EVENT.LINE_BREAK);

export const buildEventSummary = (name: string) => BOOKING_EVENT.SUMMARY(name);

const brandsBlock = () =>
  BOOKING_SHOWCASE.BRANDS.length
    ? `<b>${BOOKING_SHOWCASE.BRANDS_HEADING}</b>${BOOKING_EVENT.LINE_BREAK}${BOOKING_SHOWCASE.BRANDS.map(escapeHtml).join(' · ')}${BOOKING_EVENT.LINE_BREAK}`
    : '';

export function buildEventDescription(details: BookingEventDetails): string {
  const studioTime = formatStudioTime(details.start);
  const localTime = details.timezone ? safeFormatTime(details.start, details.timezone) : null;
  const inviteeTime = localTime && localTime !== studioTime ? localTime : null;

  const about = [
    detailLine(BOOKING_EVENT.LABEL_NAME, escapeHtml(details.name)),
    detailLine(BOOKING_EVENT.LABEL_EMAIL, escapeHtml(details.email)),
    ...(inviteeTime ? [detailLine(BOOKING_EVENT.LABEL_INVITEE_TIME, inviteeTime)] : []),
    detailLine(BOOKING_EVENT.LABEL_STUDIO_TIME, studioTime),
    ...(details.notes
      ? [detailLine(BOOKING_EVENT.LABEL_NOTES, escapeHtml(details.notes).replace(/\r?\n/g, BOOKING_EVENT.LINE_BREAK))]
      : []),
  ];

  const intro = BOOKING_EVENT.INTRO.join(BOOKING_EVENT.LINE_BREAK);
  const permissionNote = BOOKING_EVENT.PERMISSION_NOTE(BOOKING_EVENT.STUDIO_EMAIL);
  const brands = brandsBlock();

  return [
    `${permissionNote}${BOOKING_EVENT.LINE_BREAK}`,
    `${intro}${BOOKING_EVENT.LINE_BREAK}`,
    section(BOOKING_EVENT.AGENDA_HEADING, [...BOOKING_EVENT.AGENDA_POINTS]),
    section(BOOKING_EVENT.PREPARE_HEADING, [...BOOKING_EVENT.PREPARE_POINTS]),
    section(BOOKING_SHOWCASE.HEADING, showcaseLines()),
    ...(brands ? [brands] : []),
    section(BOOKING_EVENT.ABOUT_HEADING, about),
    `${BOOKING_EVENT.RESCHEDULE(BOOKING_EVENT.STUDIO_EMAIL)}${BOOKING_EVENT.LINE_BREAK}${BOOKING_EVENT.LINE_BREAK}${signatureBlock()}`,
  ].join(BOOKING_EVENT.BLOCK_SEPARATOR);
}
