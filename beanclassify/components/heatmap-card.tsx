'use client'

import { useState } from 'react'
import { Info } from 'lucide-react'

const days = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN']
const weeks = [
  [120, 240, 180, 300, 250, 80, 140],
  [200, 280, 220, 310, 290, 120, 160],
  [250, 320, 260, 340, 310, 160, 190],
  [180, 290, 210, 320, 280, 140, 170],
]

const getColor = (value: number) => {
  if (value < 100) return '#f3f4f6'
  if (value < 150) return '#d1fae5'
  if (value < 200) return '#86efac'
  if (value < 250) return '#4ade80'
  if (value < 300) return '#22c55e'
  return '#16a34a'
}

interface Tooltip {
  visible: boolean
  x: number
  y: number
  value: number
  day: string
}

export function HeatmapCard() {
  const [tooltip, setTooltip] = useState<Tooltip>({
    visible: false,
    x: 0,
    y: 0,
    value: 0,
    day: '',
  })

  const handleHover = (e: React.MouseEvent, value: number, day: string) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setTooltip({
      visible: true,
      x: rect.left,
      y: rect.top - 10,
      value,
      day,
    })
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-semibold text-gray-900">Weekly Defect Heatmap</h3>
          <button className="p-1 hover:bg-gray-100 rounded text-gray-400 transition-colors">
            <Info className="w-4 h-4" />
          </button>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-gray-900">2,064</p>
          <p className="text-xs text-[#3E1E04]">+4%</p>
        </div>
      </div>

      <div className="flex gap-8">
        {/* Heatmap */}
        <div className="flex-1">
          <div className="flex gap-1">
            {days.map((day) => (
              <div key={day} className="flex-1">
                <p className="text-xs text-gray-500 font-semibold text-center mb-2">{day}</p>
              </div>
            ))}
          </div>

          <div className="space-y-1">
            {weeks.map((week, weekIdx) => (
              <div key={weekIdx} className="flex gap-1">
                {week.map((value, dayIdx) => (
                  <div
                    key={`${weekIdx}-${dayIdx}`}
                    onMouseEnter={(e) => handleHover(e, value, days[dayIdx])}
                    onMouseLeave={() => setTooltip({ ...tooltip, visible: false })}
                    className="flex-1 aspect-square rounded-md cursor-pointer hover:ring-2 hover:ring-offset-1 hover:ring-[#3E1E04] transition-all"
                    style={{
                      backgroundColor: getColor(value),
                    }}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-2 mt-6 pt-4 border-t border-gray-100 justify-center">
        <span className="text-xs text-gray-500">Low</span>
        {['#f3f4f6', '#d1fae5', '#86efac', '#4ade80', '#22c55e', '#16a34a'].map((color) => (
          <div key={color} className="w-3 h-3 rounded-sm" style={{ backgroundColor: color }} />
        ))}
        <span className="text-xs text-gray-500">High</span>
      </div>

      {/* Tooltip */}
      {tooltip.visible && (
        <div
          className="fixed bg-gray-900 text-white px-2 py-1 rounded text-xs whitespace-nowrap z-50 pointer-events-none"
          style={{
            left: `${tooltip.x}px`,
            top: `${tooltip.y}px`,
            transform: 'translate(-50%, -100%)',
          }}
        >
          {tooltip.day}: {tooltip.value} defects
        </div>
      )}
    </div>
  )
}
