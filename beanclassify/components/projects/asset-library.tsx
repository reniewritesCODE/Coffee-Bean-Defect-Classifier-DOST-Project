'use client'

import { Image, Music, FileText } from 'lucide-react'

export function AssetLibrary() {
  return (
    <div className="py-12">
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="w-16 h-16 rounded-full bg-neutral-200 flex items-center justify-center mb-4">
          <Image className="w-8 h-8 text-neutral-400" />
        </div>
        <h3 className="text-lg font-medium text-neutral-900 mb-2">Asset Library</h3>
        <p className="text-neutral-500 text-sm max-w-sm">
          Manage and organize all your images, videos, and other assets in one centralized location. Upload new assets to get started.
        </p>
        <button className="mt-6 px-4 py-2 bg-amber-600 text-white rounded-lg font-medium text-sm hover:bg-amber-700 transition-colors">
          Upload Assets
        </button>
      </div>

      {/* Asset categories */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg border border-neutral-200 p-6 text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-blue-100 mb-4">
            <Image className="w-6 h-6 text-blue-600" />
          </div>
          <h4 className="font-medium text-neutral-900 mb-2">Images</h4>
          <p className="text-sm text-neutral-600">0 assets</p>
        </div>

        <div className="bg-white rounded-lg border border-neutral-200 p-6 text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-purple-100 mb-4">
            <Music className="w-6 h-6 text-purple-600" />
          </div>
          <h4 className="font-medium text-neutral-900 mb-2">Audio</h4>
          <p className="text-sm text-neutral-600">0 assets</p>
        </div>

        <div className="bg-white rounded-lg border border-neutral-200 p-6 text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-amber-100 mb-4">
            <FileText className="w-6 h-6 text-amber-600" />
          </div>
          <h4 className="font-medium text-neutral-900 mb-2">Documents</h4>
          <p className="text-sm text-neutral-600">0 assets</p>
        </div>
      </div>
    </div>
  )
}
