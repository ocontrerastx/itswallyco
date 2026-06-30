import { defineCollection, reference, z } from 'astro:content';
import { glob } from 'astro/loaders';

const writing = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    publishDate: z.coerce.date(),
    description: z.string(),
    featuredImage: z.string().optional(), // Cloudinary URL or local path
    relatedProjects: z.array(reference('projects')).optional().default([]),
    relatedPhotographs: z.array(reference('photographs')).optional().default([]),
    relatedVideos: z.array(reference('videos')).optional().default([]),
  }),
});

const photographs = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/photographs' }),
  schema: z.object({
    title: z.string(),
    publishDate: z.coerce.date(),
    imageUrl: z.string(), // Cloudinary URL or local path
    aspectRatio: z.string().default('4/3'),
    // Camera metadata
    camera: z.string().optional(),
    lens: z.string().optional(),
    settings: z.string().optional(), // e.g. "f/2.8, 1/250s, ISO 400"
    recipe: z.string().optional(), // Film simulation recipe name (e.g. Nikon Recipe)
    relatedWriting: z.array(reference('writing')).optional().default([]),
    relatedProjects: z.array(reference('projects')).optional().default([]),
  }),
});

const videos = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/videos' }),
  schema: z.object({
    title: z.string(),
    publishDate: z.coerce.date(),
    videoUrl: z.string(), // Link to external platform (YouTube, Vimeo, etc.)
    thumbnailUrl: z.string(), // Thumbnail image path or Cloudinary URL
    description: z.string(),
    status: z.string().optional(), // status badge (e.g. "Published")
    relatedWriting: z.array(reference('writing')).optional().default([]),
    relatedProjects: z.array(reference('projects')).optional().default([]),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    publishDate: z.coerce.date(),
    description: z.string(),
    href: z.string().optional(), // External link if exists
    featuredImage: z.string().optional(), // Cloudinary URL or local path
    selected: z.boolean().default(false), // Flag to show in "Selected Work" section
    status: z.string().optional(), // status badge (e.g. "Available", "In Development")
    relatedWriting: z.array(reference('writing')).optional().default([]),
    relatedPhotographs: z.array(reference('photographs')).optional().default([]),
    relatedVideos: z.array(reference('videos')).optional().default([]),
  }),
});

export const collections = { writing, photographs, videos, projects };
