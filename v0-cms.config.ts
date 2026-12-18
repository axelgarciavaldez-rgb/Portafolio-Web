import { z } from 'zod'
import {
  defaultSchema,
  defineCollection,
  defineConfig,
  fields,
} from 'v0-cms/config'

export default defineConfig({
  collections: {
    profile: defineCollection({
      label: 'Perfil profesional',
      body: false,
      titleField: 'name',
      schema: z.object({
        name: z.string().min(1),
        initials: z.string().min(1).max(4),
        role: fields.textarea(),
        summary: fields.textarea(),
        availability: z.string(),
        location: z.string(),
        email: fields.email(),
        linkedin: fields.url().optional(),
        resume: fields.url().optional(),
      }),
    }),
    projects: defineCollection({
      label: 'Proyectos',
      schema: defaultSchema.extend({
        category: z.string(),
        technologies: fields.tags(),
        link: fields.url().optional(),
        outcome: fields.textarea().optional(),
      }),
    }),
    skills: defineCollection({
      label: 'Habilidades',
      body: false,
      titleField: 'name',
      schema: z.object({
        name: z.string().min(1),
        group: z.string(),
        status: z.enum(['draft', 'published']).default('published'),
      }),
    }),
  },
})
