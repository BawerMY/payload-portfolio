import type { Field } from 'payload'
export const LinkField: Field = {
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
  // @TODO: validate that there is icon or label or both
  // @TODO: validate that the variant is not underline while having only icon
}
