'use client'

import { ChevronLeft, ChevronRight, Scan, Plus } from 'lucide-react'
import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { UserButton, useUser } from '@clerk/nextjs'

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const pathname = usePathname()
  const { isSignedIn, user } = useUser()

  // Collapse to icon-only when inside a project
  const isInsideProject = pathname.startsWith('/projects/')
  const effectivelyCollapsed = collapsed || isInsideProject

  const menuItems = [
    { icon: Scan, label: 'Classify', href: '/' },
    { icon: Plus, label: 'Projects', href: '/projects' },
  ]

  return (
    <div className={`${effectivelyCollapsed ? 'w-16' : 'w-64'} bg-white border-r border-gray-200 flex flex-col transition-all duration-300 h-screen overflow-y-auto flex-shrink-0`}>
      {/* Logo & Collapse */}
      <div className={`p-4 border-b border-gray-100 flex items-center ${effectivelyCollapsed ? 'justify-center' : 'justify-between'}`}>
        {!effectivelyCollapsed && (
          <Link href="/" className="flex items-center gap-2 rounded-md focus:outline-none">
            <div className="w-8 h-8 rounded-lg overflow-hidden flex-shrink-0">
              <img src="/coffe_logo.png" alt="bean logo" className="w-full h-full object-contain" />
            </div>
            <span className="font-bold text-lg text-gray-900">Bean Classify</span>
          </Link>
        )}
        {effectivelyCollapsed && (
          <Link href="/">
            <div className="w-8 h-8 rounded-lg overflow-hidden">
              <img src="/coffe_logo.png" alt="bean logo" className="w-full h-full object-contain" />
            </div>
          </Link>
        )}
        {!isInsideProject && (
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-600 transition-colors flex-shrink-0"
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        )}
      </div>

      {/* Menu */}
      <div className="flex-1 px-2 py-4 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href || (item.href === '/projects' && pathname.startsWith('/projects'))
          return (
            <Link
              key={item.href}
              href={item.href}
              title={effectivelyCollapsed ? item.label : undefined}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                isActive ? 'bg-[#965015] text-white' : 'text-gray-400 hover:bg-gray-100'
              } ${effectivelyCollapsed ? 'justify-center' : ''}`}
            >
              <Icon className="w-5 h-5 shrink-0" />
              {!effectivelyCollapsed && <span>{item.label}</span>}
            </Link>
          )
        })}
      </div>

      {/* User */}
      {isSignedIn && (
        <div className={`p-4 border-t border-gray-100 flex items-center gap-3 ${effectivelyCollapsed ? 'justify-center' : ''}`}>
          <UserButton afterSignOutUrl="/sign-in" />
          {!effectivelyCollapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-900 truncate">{user.fullName ?? user.username}</p>
              <p className="text-xs text-gray-500 truncate">{user.primaryEmailAddress?.emailAddress}</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}