'use client'

import { useState } from 'react'
import {
  Image as ImageIcon,
  Search,
  Download,
  ChevronDown,
  SlidersHorizontal,
  SplitSquareHorizontal,
  Tag,
  LayoutGrid,
  List,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export default function AssetLibraryPage() {
  const [showAnnotations, setShowAnnotations] = useState(true)

  const thumbs = ['_MG_1745.jpg', '_MG_1744.jpg', '_MG_1743.jpg', '_MG_1742.jpg', '_MG_1738.jpg']

  return (
    <div className="px-8 pb-10">
      <div className="pt-6">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-lg bg-gray-100 flex items-center justify-center text-gray-700">
            <ImageIcon className="w-4 h-4" />
          </div>
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-semibold text-gray-900">Workspace</h2>
            <button type="button" className="text-xs font-medium text-gray-500 hover:text-gray-900">
              How to Search
            </button>
          </div>
        </div>

        {/* Search row */}
        <div className="mt-5 flex items-center gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input placeholder="Search images" className="pl-9 bg-white" />
          </div>
          <Button variant="outline" className="rounded-lg gap-2">
            <Search className="w-4 h-4" />
            Search
          </Button>
          <Button variant="outline" className="rounded-lg gap-2">
            <Download className="w-4 h-4" />
            Export
          </Button>
        </div>

        {/* Filter chips row */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Input className="w-[220px] bg-white" placeholder="Filter by filename" />

          <button
            type="button"
            className="h-9 px-3 rounded-md border border-gray-200 bg-white text-sm text-gray-700 inline-flex items-center gap-2 hover:bg-gray-50"
          >
            <SplitSquareHorizontal className="w-4 h-4 text-gray-500" />
            Split <ChevronDown className="w-4 h-4 text-gray-500" />
          </button>
          <button
            type="button"
            className="h-9 px-3 rounded-md border border-gray-200 bg-white text-sm text-gray-700 inline-flex items-center gap-2 hover:bg-gray-50"
          >
            <Tag className="w-4 h-4 text-gray-500" />
            Tags <ChevronDown className="w-4 h-4 text-gray-500" />
          </button>
          <button
            type="button"
            className="h-9 px-3 rounded-md border border-gray-200 bg-white text-sm text-gray-700 inline-flex items-center gap-2 hover:bg-gray-50"
          >
            Projects <ChevronDown className="w-4 h-4 text-gray-500" />
          </button>
          <button
            type="button"
            className="h-9 px-3 rounded-md border border-gray-200 bg-white text-sm text-gray-700 inline-flex items-center gap-2 hover:bg-gray-50"
          >
            Sort By <span className="font-medium">Newest</span> <ChevronDown className="w-4 h-4 text-gray-500" />
          </button>
          <button
            type="button"
            className="h-9 px-3 rounded-md border border-gray-200 bg-white text-sm text-gray-700 inline-flex items-center gap-2 hover:bg-gray-50"
          >
            <SlidersHorizontal className="w-4 h-4 text-gray-500" />
            Search by Image
          </button>

          <div className="flex-1" />

          <label className="inline-flex items-center gap-2 text-sm text-gray-700 select-none">
            <button
              type="button"
              onClick={() => setShowAnnotations((v) => !v)}
              className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                showAnnotations ? 'bg-[#965015]' : 'bg-gray-300'
              }`}
              aria-pressed={showAnnotations}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  showAnnotations ? 'translate-x-4' : 'translate-x-1'
                }`}
              />
            </button>
            <span className="text-xs text-gray-600">Show annotations</span>
          </label>

          <div className="inline-flex rounded-md border border-gray-200 bg-white overflow-hidden">
            <button
              type="button"
              className="h-9 w-9 flex items-center justify-center text-gray-600 hover:bg-gray-50"
              aria-label="List view"
            >
              <List className="w-4 h-4" />
            </button>
            <button
              type="button"
              className="h-9 w-9 flex items-center justify-center text-[#965015] bg-[#965015]/10 hover:bg-[#965015]/15"
              aria-label="Grid view"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Selection row */}
        <div className="mt-4 flex items-center gap-2 text-xs text-gray-600">
          <div className="h-5 w-5 rounded border border-gray-300 bg-white flex items-center justify-center">
            <span className="text-[10px]">✓</span>
          </div>
          <span>0 images selected</span>
        </div>

        {/* Thumbnails */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {thumbs.map((name) => (
            <div key={name} className="space-y-2">
              <div className="rounded-lg bg-gray-200 h-28" />
              <p className="text-xs text-gray-600 text-center">{name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

