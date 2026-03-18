'use client'

import { Search, Sun, Bell, Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export function TopNav() {
  return (
    <div className="h-16 bg-white border-b border-gray-200 px-8 flex items-center justify-between">
      {/* Search Bar */}
      <div className="relative w-64">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <Input
          placeholder="Search..."
          className="pl-10 bg-gray-50 border-gray-200 rounded-lg text-sm"
        />
      </div>

      {/* Right Side Icons & Button */}
      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-600 transition-colors">
          <Sun className="w-5 h-5" />
        </button>
        <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-600 border border-gray-200 transition-colors">
          <Bell className="w-5 h-5" />
        </button>
        <Button className="bg-[#3E1E04] hover:bg-[#3E1E04]/90 text-white gap-2 rounded-lg">
          <Download className="w-4 h-4" />
          <span>Export Report</span>
        </Button>
      </div>
    </div>
  )
}
