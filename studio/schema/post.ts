import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'post',
  title: 'Editorial Article',
  type: 'document',
  fields: [
    defineField({ 
      name: 'title', 
      title: 'Headline', 
      type: 'string' 
    }),
    defineField({ 
      name: 'slug', 
      title: 'Slug', 
      type: 'slug', 
      options: { source: 'title' } 
    }),
    defineField({ 
      name: 'mainImage', 
      title: 'Cover Image', 
      type: 'image' 
    }),
    defineField({ 
      name: 'body', 
      title: 'Content', 
      type: 'array', 
      of: [{ type: 'block' }] 
    }),
  ],
})