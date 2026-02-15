import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'service',
  title: 'Service Card',
  type: 'document',
  fields: [
    defineField({ 
      name: 'title', 
      title: 'Service Name', 
      type: 'string' 
    }),
    defineField({ 
      name: 'price', 
      title: 'Price', 
      type: 'string',
      description: 'e.g. ₹5,000'
    }), 
    defineField({ 
      name: 'bookingLink', 
      title: 'Cal.com Link', 
      type: 'url' 
    }),
  ],
})