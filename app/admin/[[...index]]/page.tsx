'use client'

import { NextStudio } from 'next-sanity/studio'
import config from '@/sanity.config' // @ refers to the root

export default function AdminPage() {
  return <NextStudio config={config} />
}