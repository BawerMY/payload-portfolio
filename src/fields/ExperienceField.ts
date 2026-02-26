import type { Field } from 'payload'

export const ExperienceField: Field = {
  name: 'experience',
  type: 'group',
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
