'use client'

import { Info } from 'lucide-react'

export function ClassifyHeader() {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900 text-balance">
            Classify Coffee Beans
          </h1>
          <p className="text-neutral-600 text-base mt-2">
            Capture and analyze your coffee bean batches in real-time
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 text-neutral-700 border border-neutral-200 rounded-lg hover:bg-neutral-50 transition-colors text-sm font-medium">
          <Info className="w-4 h-4" />
          How it works
        </button>
      </div>
    </div>
  )
}
