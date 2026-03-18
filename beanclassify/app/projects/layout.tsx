'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isProjects = pathname === '/projects'
  const isAssetLibrary = pathname === '/projects/asset-library'

  return (
    <div className="flex-1 overflow-y-auto">
      {/* <div className="px-8 pt-4 pb-0 bg-white border-b border-gray-200">
        <div className="flex items-start justify-between gap-6">
          <div className="min-w-0">
            <h1 className="text-2xl font-semibold text-gray-900 truncate">Renies Workspace</h1>

            <div className="mt-4 flex items-center gap-6">
              <Link
                href="/projects"
                className={`text-sm font-medium pb-3 border-b-2 transition-colors ${
                  isProjects
                    ? 'text-[#965015] border-[#965015]'
                    : 'text-gray-600 border-transparent hover:text-gray-900'
                }`}
              >
                Projects
              </Link>
              <Link
                href="/projects/asset-library"
                className={`text-sm font-medium pb-3 border-b-2 transition-colors ${
                  isAssetLibrary
                    ? 'text-[#965015] border-[#965015]'
                    : 'text-gray-600 border-transparent hover:text-gray-900'
                }`}
              >
                Asset Library
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex -space-x-2">
              <Avatar className="h-8 w-8 ring-2 ring-white">
                <AvatarImage src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=128&h=128&fit=crop" />
                <AvatarFallback>R</AvatarFallback>
              </Avatar>
              <Avatar className="h-8 w-8 ring-2 ring-white">
                <AvatarImage src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=128&h=128&fit=crop" />
                <AvatarFallback>A</AvatarFallback>
              </Avatar>
              <div className="h-8 w-8 rounded-full bg-gray-100 ring-2 ring-white flex items-center justify-center text-xs font-semibold text-gray-600">
                +1
              </div>
            </div>

            <Button className="bg-[#965015] hover:bg-[#965015]/90 text-white gap-2 rounded-lg">
              <Plus className="w-4 h-4" />
              Invite Team
            </Button>
          </div>
        </div>
      </div> */}

      {children}
    </div>
  )
}

