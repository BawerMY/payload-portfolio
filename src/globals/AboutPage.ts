import { LinkField } from '@/fields/LinkField'
import { GlobalConfig } from 'payload'

export const AboutPage: GlobalConfig = {
  slug: 'about-page',
  fields: [
    {
      name: 'about-me',
      type: 'group',
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'heading', type: 'text', required: true },
        { name: 'paragraph', type: 'text' },
        {
          name: 'links',
          type: 'array',
          fields: [LinkField],
        },
      ],
    },
    {
      name: 'skills',
      type: 'group',
      fields: [
        { name: 'heading', type: 'text', required: true },
        { name: 'paragraph', type: 'text' },
        {
          name: 'links',
          type: 'array',
          fields: [
            { name: 'label', type: 'text', required: true },
            { name: 'url', type: 'text' },
          ],
        },
      ],
    },
    {
      name: 'experience',
      type: 'group',
      fields: [
        { name: 'heading', type: 'text', required: true },
        { name: 'paragraph', type: 'text' },
        {
          name: 'links',
          type: 'array',
          fields: [
            { name: 'label', type: 'text', required: true },
            { name: 'url', type: 'text' },
          ],
        },
      ],
    },
  ],
}
