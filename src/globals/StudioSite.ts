import type { GlobalConfig } from 'payload'

import { authenticated } from '@/access/authenticated'

export const StudioSite: GlobalConfig = {
  slug: 'studio-site',
  access: {
    read: () => true,
    update: authenticated,
  },
  admin: {
    group: 'Site',
  },
  fields: [
    {
      name: 'siteTitle',
      type: 'text',
      required: true,
    },
    {
      name: 'logo',
      type: 'upload',
      relationTo: 'media',
      required: true,
      admin: {
        description: 'Banner-format studio logo shown at the top of the homepage.',
      },
    },
    {
      name: 'backgroundImage',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'Large background image used behind the homepage with a blur effect.',
      },
    },
    {
      name: 'links',
      type: 'array',
      maxRows: 6,
      admin: {
        initCollapsed: true,
      },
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
      ],
    },
    {
      name: 'featuredGame',
      type: 'group',
      required: true,
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
          admin: {
            description: 'Internal label for editors. This is not shown publicly.',
          },
        },
        {
          name: 'steamUrl',
          type: 'text',
          required: true,
        },
        {
          name: 'artwork',
          type: 'array',
          minRows: 1,
          maxRows: 8,
          required: true,
          admin: {
            description: 'Upload Steam capsule art and assign a layout for each image.',
            initCollapsed: true,
          },
          fields: [
            {
              name: 'image',
              type: 'upload',
              relationTo: 'media',
              required: true,
            },
            {
              name: 'altOverride',
              type: 'text',
            },
            {
              name: 'sortOrder',
              type: 'number',
            },
          ],
        },
      ],
    },
  ],
}
