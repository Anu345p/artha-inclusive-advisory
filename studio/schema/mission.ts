import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'mission',
  title: 'Mission & Vision',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Section Title',
      type: 'string',
      initialValue: 'Our Mission',
    }),
    defineField({
      name: 'missionStatement',
      title: 'Mission Statement',
      description: 'The core purpose (e.g., "Turning Infrastructure into Inclusion")',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'visionStatement',
      title: 'Vision Statement',
      description: 'The future goal (e.g., "A world where finance is fair")',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'coreValues',
      title: 'Core Values',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        layout: 'tags',
      },
      description: 'Press Enter after each value (e.g., Integrity, Transparency, Impact)',
    }),
    defineField({
      name: 'mainImage',
      title: 'Mission Image',
      type: 'image',
      options: { hotspot: true },
    }),
  ],
})