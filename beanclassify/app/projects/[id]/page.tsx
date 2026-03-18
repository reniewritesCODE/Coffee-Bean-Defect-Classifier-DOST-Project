'use client'

import { redirect } from 'next/navigation'

// Redirect /projects/[id] → /projects/[id]/upload automatically
export default function ProjectIndexPage({ params }: { params: { id: string } }) {
  redirect(`/projects/${params.id}/upload`)
}