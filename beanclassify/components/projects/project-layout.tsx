'use client'

import { useParams, useSearchParams, usePathname, useRouter } from 'next/navigation'
import Link from 'next/link'
import { Upload, Scan, Image, ChevronLeft } from 'lucide-react'

interface ProjectLayoutProps {
  children: React.ReactNode
}

export function ProjectLayout({ children }: ProjectLayoutProps) {
  const params = useParams()
  const searchParams = useSearchParams()
  const pathname = usePathname()
  const router = useRouter()

  const projectId = params.id as string
  const projectName = searchParams.get('name') ?? 'Project'

  const navItems = [
    {
      icon: Upload,
      label: 'Upload',
      href: `/projects/${projectId}/upload`,
      description: 'Upload images or files',
    },
    {
      icon: Scan,
      label: 'Classify',
      href: `/projects/${projectId}/classify`,
      description: 'Live camera analysis',
    },
    {
      icon: Image,
      label: 'Detected',
      href: `/projects/${projectId}/detected`,
      description: 'All analyzed images',
    },
  ]

  return (
    <div className="flex h-screen overflow-hidden flex-1">
      {/* Project second sidebar */}
      <div className="w-56 bg-white border-r border-gray-200 flex flex-col flex-shrink-0 h-screen">

        {/* Project header */}
        <div className="p-4 border-b border-gray-100">
          <button
            onClick={() => router.push('/projects')}
            className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-800 transition-colors mb-3"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            All Projects
          </button>
          <p className="text-sm font-semibold text-gray-900 truncate" title={projectName}>
            {projectName}
          </p>
          <p className="text-xs text-gray-400 mt-0.5">Object Detection</p>
        </div>

        {/* Nav items */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-2 mb-2">Data</p>
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-amber-50 text-amber-700 border border-amber-200'
                    : 'text-gray-500 hover:bg-gray-50 hover:text-gray-800'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {item.label}
              </Link>
            )
          })}
        </nav>
      </div>

      {/* Main content */}
      <div className="flex-1 overflow-auto bg-gray-50">
        {children}
      </div>
    </div>
  )
}