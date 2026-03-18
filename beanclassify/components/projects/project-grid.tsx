'use client'

import { Folder, FileText } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { ProjectItem } from '@/app/projects/page'

interface ProjectsGridProps {
  items: ProjectItem[]
}

export function ProjectsGrid({ items }: ProjectsGridProps) {
  const router = useRouter()

  const handleClick = (item: ProjectItem) => {
    if (item.type === 'project') {
      router.push(`/projects/${item.id}?name=${encodeURIComponent(item.name)}`)
    }
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="w-16 h-16 rounded-full bg-neutral-200 flex items-center justify-center mb-4">
          <FileText className="w-8 h-8 text-neutral-400" />
        </div>
        <h3 className="text-lg font-medium text-neutral-900 mb-2">No projects yet</h3>
        <p className="text-neutral-500 text-sm">Create your first project or folder to get started</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {items.map((item) => (
        <div
          key={item.id}
          onClick={() => handleClick(item)}
          className="bg-white rounded-lg border border-neutral-200 p-4 hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              {item.type === 'folder' ? (
                <div className="p-2 bg-amber-100 rounded-lg group-hover:bg-amber-200 transition-colors">
                  <Folder className="w-5 h-5 text-amber-600" />
                </div>
              ) : (
                <div className="p-2 bg-blue-100 rounded-lg group-hover:bg-blue-200 transition-colors">
                  <FileText className="w-5 h-5 text-blue-600" />
                </div>
              )}
              <div>
                <h3 className="font-medium text-neutral-900 group-hover:text-neutral-700">{item.name}</h3>
                <p className="text-xs text-neutral-500 mt-0.5">{item.type === 'folder' ? 'Folder' : 'Project'}</p>
              </div>
            </div>
          </div>
          <div className="text-xs text-neutral-500">
            Created {item.dateCreated.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
          </div>
        </div>
      ))}
    </div>
  )
}