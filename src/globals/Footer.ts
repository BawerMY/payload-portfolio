import { GlobalConfig } from 'payload'

export const Footer: GlobalConfig = {
  slug: 'footer',
  fields: [
    {
      name: 'label',
      type: 'text',
      required: true,
    },
    {
      name: 'paragraph',
      type: 'richText',
    },
    {
      name: 'socials',
      type: 'array',
      fields: [
        {
          name: 'icon',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
        {
          name: 'url',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'contact-form',
      type: 'group',
      fields: [
        { name: 'name-label', type: 'text', required: true },
        { name: 'email-label', type: 'text', required: true },
        { name: 'subject-label', type: 'text', required: true },
        { name: 'message-label', type: 'text', required: true },
        { name: 'submit-label', type: 'text', required: true },
      ],
    },
    {
      name: 'legal-footer-notice',
      type: 'text',
    },
  ],
}
