/**
 * Content collections. Files live in src/content/<collection>/ so the
 * Keystatic CMS (Phase 5) can read and write the same entries.
 * Markdown entries carry long-form body text; YAML entries are data only.
 */
import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const serviceSlug = z.enum([
  'educational-consultancy',
  'research-data-policy',
  'training-human-capital',
  'hr-organisational-development',
  'digital-marketing-communication',
]);

const insights = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/insights' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      type: z.enum(['article', 'research', 'policy-brief', 'commentary']),
      summary: z.string().max(280),
      publishDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      authors: z.array(reference('team')).default([]),
      services: z.array(serviceSlug).default([]),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      /** Downloadable PDF for research and policy briefs, path under /public. */
      attachment: z.string().optional(),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
    }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      status: z.enum(['current', 'completed']),
      summary: z.string().max(280),
      client: z.string().optional(),
      /** Shown when the client can't be named publicly, e.g. "State ministry". */
      clientType: z.string().optional(),
      location: z.string().optional(),
      startDate: z.coerce.date(),
      endDate: z.coerce.date().optional(),
      services: z.array(serviceSlug).min(1),
      outcomes: z.array(z.string()).default([]),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
    }),
});

const team = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/team' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      role: z.string(),
      group: z.enum(['board', 'consultant', 'associate']),
      /** Lower numbers appear first within a group. */
      order: z.number().int().default(100),
      photo: image().optional(),
      photoAlt: z.string().optional(),
      shortBio: z.string().max(240).optional(),
      linkedin: z.url().optional(),
      draft: z.boolean().default(false),
    }),
});

const careers = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/careers' }),
  schema: z
    .object({
      title: z.string(),
      type: z.enum(['job', 'internship', 'volunteer']),
      summary: z.string().max(280),
      location: z.string(),
      workMode: z.enum(['on-site', 'hybrid', 'remote']).default('on-site'),
      /** Leave empty for rolling applications. */
      deadline: z.coerce.date().optional(),
      applyEmail: z.email().optional(),
      applyUrl: z.url().optional(),
      draft: z.boolean().default(false),
    })
    .refine((v) => v.applyEmail || v.applyUrl, {
      message: 'Provide applyEmail or applyUrl',
    }),
});

const testimonials = defineCollection({
  loader: glob({ pattern: '**/*.{yaml,yml,json}', base: './src/content/testimonials' }),
  schema: z.object({
    quote: z.string(),
    name: z.string(),
    role: z.string().optional(),
    organisation: z.string().optional(),
    project: reference('projects').optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

const gallery = defineCollection({
  loader: glob({ pattern: '**/*.{yaml,yml,json}', base: './src/content/gallery' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      kind: z.enum(['photo', 'video', 'event', 'training']),
      date: z.coerce.date(),
      image: image().optional(),
      alt: z.string().optional(),
      /** YouTube or Vimeo URL for videos. */
      videoUrl: z.url().optional(),
      description: z.string().optional(),
      project: reference('projects').optional(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { insights, projects, team, careers, testimonials, gallery };
