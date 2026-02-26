import type { Field } from 'payload'

export const LinkField: Field = {
  name: 'experience',
  type: 'array',
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'company',
      type: 'text',
    },
    {
      name: 'description',
      type: 'text',
    },
    {
      name: 'start',
      type: 'date',
      required: true,
    },
    {
      name: 'ongoing',
      type: 'checkbox',
    },
    {
      name: 'end',
      type: 'date',
      required: true,
      admin: {
        condition: (_, siblingData: Record<string, any>) => !siblingData?.ongoing,
      },
    },
  ],
}
