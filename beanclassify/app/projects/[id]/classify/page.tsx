'use client'

import { Scan } from 'lucide-react'
import { ProjectLayout } from '@/components/projects/project-layout'
import { CaptureUI } from '@/components/classify/capture-ui'
import { useState } from 'react'

export default function ProjectClassifyPage() {
  const [results, setResults] = useState<any[]>([])

  const handleCapture = (result: any) => {
    setResults((prev) => [{ ...result, id: Date.now(), timestamp: new Date() }, ...prev])
  }

  return (
    <ProjectLayout>
      <div className="p-8 h-full flex flex-col">
        <div className="flex items-center gap-3 mb-6">
          <Scan className="w-6 h-6 text-neutral-700" />
          <h1 className="text-2xl font-bold text-neutral-900">Classify</h1>
        </div>
        <p className="text-sm text-neutral-500 mb-6">
          Use your live camera to detect and classify coffee bean defects in real time.
        </p>
        <div className="flex-1 min-h-0">
          <CaptureUI onCapture={handleCapture} />
        </div>
      </div>
    </ProjectLayout>
  )
}  