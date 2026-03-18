'use client'

import { useState } from 'react'
import { Search, ChevronDown } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { ProjectsGrid } from '@/components/projects/project-grid'
import { NewProjectDialog } from '@/components/projects/new-project-dialog'
import { NewFolderDialog } from '@/components/projects/new-folder-dialog'
import { AssetLibrary } from '@/components/projects/asset-library'
import { useUser, UserButton } from '@clerk/nextjs'

export interface Project {
  id: string
  name: string
  type: 'project'
  dateCreated: Date
}

export interface Folder {
  id: string
  name: string
  type: 'folder'
  dateCreated: Date
}

export type ProjectItem = Project | Folder

export default function ProjectsPage() {
  const { user } = useUser()
  const [items, setItems] = useState<ProjectItem[]>([])
  const [activeTab, setActiveTab] = useState<'projects' | 'assets'>('projects')
  const [showNewProjectDialog, setShowNewProjectDialog] = useState(false)
  const [showNewFolderDialog, setShowNewFolderDialog] = useState(false)

  const handleAddProject = (name: string) => {
    const newProject: Project = {
      id: `project-${Date.now()}`,
      name,
      type: 'project',
      dateCreated: new Date(),
    }
    setItems([newProject, ...items])
    setShowNewProjectDialog(false)
  }

  const handleAddFolder = (name: string) => {
    const newFolder: Folder = {
      id: `folder-${Date.now()}`,
      name,
      type: 'folder',
      dateCreated: new Date(),
    }
    setItems([newFolder, ...items])
    setShowNewFolderDialog(false)
  }

  // Derive workspace name from Clerk user
  const workspaceName = user
    ? `${user.firstName ?? user.username ?? 'My'}'s Workspace`
    : 'My Workspace'

  return (
    <div className="flex flex-col h-screen overflow-hidden">

      {/* ── Page header ── */}
      <div className="px-8 pt-8 pb-0 flex-shrink-0">
        <div className="flex items-center justify-between mb-5">
          <h1 className="text-2xl font-bold text-neutral-900">{workspaceName}</h1>

          {/* User avatars + invite button */}
          <div className="flex items-center gap-3">
            <UserButton afterSignOutUrl="/sign-in" />
            <button className="px-4 py-2 bg-amber-600 text-white rounded-lg font-medium text-sm hover:bg-amber-700 flex items-center gap-2 transition-colors">
              <span>+</span> Invite Team
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-6 border-b border-neutral-200">
          <button
            onClick={() => setActiveTab('projects')}
            className={`pb-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'projects'
                ? 'border-amber-600 text-amber-600'
                : 'border-transparent text-neutral-500 hover:text-neutral-700'
            }`}
          >
            Projects
          </button>
          <button
            onClick={() => setActiveTab('assets')}
            className={`pb-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'assets'
                ? 'border-amber-600 text-amber-600'
                : 'border-transparent text-neutral-500 hover:text-neutral-700'
            }`}
          >
            Asset Library
          </button>
        </div>
      </div>

      {/* ── Toolbar ── */}
      <div className="px-8 pt-5 pb-4 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="relative w-[220px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input placeholder="Search projects" className="pl-9 bg-white" />
          </div>
          <button
            type="button"
            className="h-9 px-3 rounded-md border border-gray-200 bg-white text-sm text-gray-700 inline-flex items-center gap-2 hover:bg-gray-50"
          >
            Sort: Date Edited <ChevronDown className="w-4 h-4 text-gray-500" />
          </button>
        </div>

        {activeTab === 'projects' && (
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowNewFolderDialog(true)}
              className="px-4 py-2 bg-neutral-900 text-white rounded-lg font-medium text-sm hover:bg-neutral-800 flex items-center gap-2 transition-colors"
            >
              <span>+</span> New Folder
            </button>
            <button
              onClick={() => setShowNewProjectDialog(true)}
              className="px-4 py-2 bg-amber-600 text-white rounded-lg font-medium text-sm hover:bg-amber-700 flex items-center gap-2 transition-colors"
            >
              <span>+</span> New Project
            </button>
          </div>
        )}
      </div>

      {/* ── Content ── */}
      <div className="flex-1 overflow-auto px-8 pb-8">
        {activeTab === 'projects' ? (
          <ProjectsGrid items={items} />
        ) : (
          <AssetLibrary />
        )}
      </div>

      <NewProjectDialog
        open={showNewProjectDialog}
        onOpenChange={setShowNewProjectDialog}
        onSubmit={handleAddProject}
      />
      <NewFolderDialog
        open={showNewFolderDialog}
        onOpenChange={setShowNewFolderDialog}
        onSubmit={handleAddFolder}
      />
    </div>
  )
}