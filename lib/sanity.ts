import { createClient } from 'next-sanity'

export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'hbdlj6s1',
  dataset: 'production',
  apiVersion: '2024-01-01',
  useCdn: false, // Set to false so you see updates immediately
})