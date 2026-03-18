'use client'

import { useState } from 'react'
import { Search } from 'lucide-react'

interface ProjectsHeaderProps {
  activeTab: 'projects' | 'assets'
  onTabChange: (tab: 'projects' | 'assets') => void
  onAssetLibraryClick: () => void
}

export function ProjectsHeader({ activeTab, onTabChange, onAssetLibraryClick }: ProjectsHeaderProps) {
  const [searchQuery, setSearchQuery] = useState('')

  const handleAssetTabClick = () => {
    onAssetLibraryClick()
    onTabChange('assets')
  }

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900 text-balance">
            Renties Workspace
          </h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-white font-semibold text-sm">
              R
            </div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-rose-600 flex items-center justify-center text-white font-semibold text-sm">
              K
            </div>
            <span className="text-sm text-neutral-600 font-medium">+1</span>
          </div>
          <button className="px-4 py-2 bg-amber-600 text-white rounded-lg font-medium text-sm hover:bg-amber-700 transition-colors">
            Invite Team
          </button>
        </div>
      </div>

      <div className="flex items-center gap-6 border-b border-neutral-200">
        <button
          onClick={() => onTabChange('projects')}
          className={`px-1 py-3 text-base font-medium border-b-2 transition-colors ${
            activeTab === 'projects'
              ? 'text-amber-600 border-amber-600'
              : 'text-neutral-600 border-transparent hover:text-neutral-900'
          }`}
        >
          Projects
        </button>
        <button
          onClick={handleAssetTabClick}
          className={`px-1 py-3 text-base font-medium border-b-2 transition-colors ${
            activeTab === 'assets'
              ? 'text-amber-600 border-amber-600'
              : 'text-neutral-600 border-transparent hover:text-neutral-900'
          }`}
        >
          Asset Library
        </button>
      </div>

      {activeTab === 'projects' && (
        <div className="flex items-center justify-between gap-4 mt-6">
          <div className="flex-1 max-w-sm">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
              <input
                type="text"
                placeholder="Search projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-neutral-200 rounded-lg text-sm placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
            </div>
          </div>
          <button className="px-3 py-2 text-sm text-neutral-600 border border-neutral-200 rounded-lg hover:bg-neutral-50 transition-colors flex items-center gap-2">
            Sort: Date Edited
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </button>
        </div>
      )}
    </div>
  )
}
