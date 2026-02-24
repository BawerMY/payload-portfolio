import type { Field } from 'payload'

export const Link: Field = {
  name: 'link',
  type: 'group',
  fields: [
    {
      name: 'label',
      type: 'text',
      required: true,
    },
    {
      name: 'url',
      type: 'text',
      required: true,
    },
    {
      name: 'openNewTab',
      type: 'checkbox',
      defaultValue: false,
    },
    {
      name: 'variant',
      type: 'select',
      options: ['button', 'underline'],
      defaultValue: 'underline',
    },
    {
      name: 'icon',
      type: 'upload',
      relationTo: 'media',
    },
  ],
}
