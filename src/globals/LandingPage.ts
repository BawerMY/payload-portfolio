import { Link } from '@/fields/Link'
import { GlobalConfig } from 'payload'

export const LandingPage: GlobalConfig = {
  slug: 'landing-page',
  fields: [
    {
      name: 'hero',
      type: 'group',
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'heading', type: 'text', required: true },
        { name: 'paragraph', type: 'text' },
        { name: 'links', type: 'array', fields: [Link] },
        { name: 'image', type: 'upload', relationTo: 'media' },
      ],
    },
    {
      name: 'featured-projects',
      type: 'group',
      fields: [
        { name: 'heading', type: 'text', required: true },
        { name: 'paragraph', type: 'text' },
        { name: 'metadata-label', type: 'text', required: true },
      ],
    },
    {
      name: 'about-me',
      type: 'group',
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'heading', type: 'text', required: true },
        { name: 'paragraph', type: 'text' },
        Link,
      ],
    },
  ],
}
