import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    projects: defineCollection({
      label: 'Portfolio Projects',
      schema: z.object({
        title: fields.text(),
        status: z.enum(['draft', 'published']).default('published'),
        image: fields.image(),
        desc: fields.textarea(),
        metrics: z.array(z.string()).min(1),
        tags: z.array(z.string()),
        galleryLabel: fields.text(),
        gallery: z.array(
          z.object({
            src: fields.image(),
            caption: fields.textarea(),
          }),
        ).min(1),
        specifications: z.array(
          z.object({
            heading: fields.text(),
            items: z.array(z.string()),
          }),
        ).optional(),
      }),
    }),
    manuscripts: defineCollection({
      label: 'Manuscripts in Preparation',
      schema: z.object({
        title: fields.text(),
        status: z.enum(['in-preparation']).default('in-preparation'),
        topicTags: z.array(z.string()),
        venueLine: fields.text(),
        statusLine: fields.text(),
        manuscriptUrl: fields.text(),
      }),
    }),
    experienceCertificates: defineCollection({
      label: 'Experience Certificates',
      schema: z.object({
        title: fields.text(),
        dhumketuCertificate: fields.image(),
        softsasiCertificate: fields.image(),
        softsasiDate: fields.text(),
      }),
    }),
  },
})
