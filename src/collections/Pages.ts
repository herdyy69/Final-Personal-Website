import type { CollectionConfig } from 'payload'

import { aboutBlocks } from './blocks/about'
import { homeBlocks } from './blocks/home'

export const Pages: CollectionConfig = {
  slug: 'pages',
  labels: {
    singular: 'Page',
    plural: 'Pages',
  },
  admin: {
    defaultColumns: ['title', 'slug', 'updatedAt'],
    group: 'Site Content',
  },
  versions: {
    drafts: true,
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      localized: true,
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
    },
    {
      name: 'layout',
      type: 'select',
      required: true,
      options: [
        { label: 'Default', value: 'default' },
        // Add more layout options as needed
      ],
    },
    {
      name: 'sections',
      type: 'blocks',
      localized: true,
      required: true,
      blocks: [...homeBlocks, ...aboutBlocks],
    },
    {
      name: 'seo',
      type: 'group',
      label: 'SEO',
      fields: [
        {
          name: 'title',
          type: 'text',
          localized: true,
        },
        {
          name: 'description',
          type: 'textarea',
          localized: true,
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
        },
      ],
    },
  ],
}
