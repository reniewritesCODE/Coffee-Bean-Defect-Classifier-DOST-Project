'use client'

import { Image as ImageIcon, Upload, Scan } from 'lucide-react'
import { ProjectLayout } from '@/components/projects/project-layout'

// In a real app this would come from a database/store
// For now it shows an empty state with guidance
export default function DetectedPage() {
  return (
    <ProjectLayout>
      <div className="p-8">
        <div className="flex items-center gap-3 mb-6">
          <ImageIcon className="w-6 h-6 text-neutral-700" />
          <h1 className="text-2xl font-bold text-neutral-900">Detected</h1>
        </div>

        <p className="text-sm text-neutral-500 mb-8">
          All images with annotated defects from uploads and live captures will appear here.
        </p>

        {/* Empty state */}
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="w-20 h-20 rounded-full bg-neutral-100 flex items-center justify-center mb-5">
            <ImageIcon className="w-10 h-10 text-neutral-400" />
          </div>
          <h3 className="text-lg font-semibold text-neutral-900 mb-2">No detections yet</h3>
          <p className="text-neutral-500 text-sm max-w-sm mb-8">
            Analyzed images will appear here once you upload files or capture beans using the live camera.
          </p>
          <div className="flex gap-3">
            <a
              href="upload"
              className="flex items-center gap-2 px-4 py-2.5 bg-amber-600 text-white rounded-lg text-sm font-medium hover:bg-amber-700 transition-colors"
            >
              <Upload className="w-4 h-4" />
              Upload Images
            </a>
            <a
              href="classify"
              className="flex items-center gap-2 px-4 py-2.5 border border-neutral-200 text-neutral-700 rounded-lg text-sm font-medium hover:bg-neutral-50 transition-colors"
            >
              <Scan className="w-4 h-4" />
              Live Classify
            </a>
          </div>
        </div>
      </div>
    </ProjectLayout>
  )
}