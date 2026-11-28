import { getCollection, type CollectionEntry } from 'astro:content';
import { services, type ServiceSlug } from '@/config/site';

/* ---------------------------------------------------------------- Labels */

export const insightTypeLabel = {
  article: 'Article',
  research: 'Research',
  'policy-brief': 'Policy brief',
  commentary: 'Commentary',
} as const satisfies Record<CollectionEntry<'insights'>['data']['type'], string>;

export const careerTypeLabel = {
  job: 'Job',
  internship: 'Internship',
  volunteer: 'Volunteer role',
} as const satisfies Record<CollectionEntry<'careers'>['data']['type'], string>;

export const workModeLabel = {
  'on-site': 'On-site',
  hybrid: 'Hybrid',
  remote: 'Remote',
} as const;

export const galleryKindLabel = {
  photo: 'Photo',
  video: 'Video',
  event: 'Event',
  training: 'Training session',
} as const satisfies Record<CollectionEntry<'gallery'>['data']['kind'], string>;

export const teamGroupLabel = {
  board: 'Board of Directors',
  consultant: 'Consultants',
  associate: 'Professional and research associates',
} as const satisfies Record<CollectionEntry<'team'>['data']['group'], string>;

export const serviceTitle = (slug: ServiceSlug) => services.find((s) => s.slug === slug)?.title ?? slug;

/* ---------------------------------------------------------------- Dates */

// Content dates are calendar dates parsed as UTC midnight; format in UTC so the
// build machine's time zone can't shift them by a day.
const longDate = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const monthYear = new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });

export const formatDate = (d: Date) => longDate.format(d);
export const formatMonth = (d: Date) => monthYear.format(d);
export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

/** "March 2025 – present" / "March 2025 – June 2026" */
export function formatPeriod(start: Date, end?: Date) {
  return `${formatMonth(start)} – ${end ? formatMonth(end) : 'present'}`;
}

/* ---------------------------------------------------------------- Queries (drafts never ship) */

const byDateDesc = <T extends { data: Record<string, unknown> }>(key: string) => (a: T, b: T) =>
  (b.data[key] as Date).valueOf() - (a.data[key] as Date).valueOf();

export async function getInsights() {
  const all = await getCollection('insights', ({ data }) => !data.draft);
  return all.sort(byDateDesc('publishDate'));
}

export async function getProjects() {
  const all = await getCollection('projects', ({ data }) => !data.draft);
  return all.sort(byDateDesc('startDate'));
}

export async function getTeam() {
  const all = await getCollection('team', ({ data }) => !data.draft);
  return all.sort((a, b) => a.data.order - b.data.order || a.data.name.localeCompare(b.data.name));
}

export async function getTestimonials() {
  const all = await getCollection('testimonials', ({ data }) => !data.draft);
  return all.sort((a, b) => Number(b.data.featured) - Number(a.data.featured));
}

export async function getGallery() {
  const all = await getCollection('gallery', ({ data }) => !data.draft);
  return all.sort(byDateDesc('date'));
}

/**
 * Careers: open roles first (soonest deadline first, rolling last), then
 * closed roles. "Closed" is evaluated at build time — schedule a daily
 * rebuild (Phase 5) so deadlines pass on time.
 */
export async function getCareers(now = new Date()) {
  const all = await getCollection('careers', ({ data }) => !data.draft);
  const isOpen = (e: CollectionEntry<'careers'>) => !e.data.deadline || e.data.deadline >= startOfDay(now);
  const open = all
    .filter(isOpen)
    .sort((a, b) => (a.data.deadline?.valueOf() ?? Infinity) - (b.data.deadline?.valueOf() ?? Infinity));
  const closed = all.filter((e) => !isOpen(e));
  return { open, closed };
}

function startOfDay(d: Date) {
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
}

/** Initials for people without a photo. */
export const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter((p) => p && !/^(dr|prof|mr|mrs|ms|engr)\.?$/i.test(p))
    .slice(0, 2)
    .map((p) => p[0]!.toUpperCase())
    .join('');

/** Estimated reading time from raw Markdown, ~220 words per minute. */
export function readingMinutes(markdown = '') {
  const text = markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`~-]/g, ' ');
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}
