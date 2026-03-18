'use client'

import { Info } from 'lucide-react'

export function AccuracyGauge() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-sm font-semibold text-gray-900">Classification Accuracy</h3>
        <button className="p-1 hover:bg-gray-100 rounded text-gray-400 transition-colors">
          <Info className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 flex items-center justify-center mb-6">
        <div className="relative w-32 h-32">
          <svg className="w-full h-full" viewBox="0 0 140 140">
            {/* Background arc */}
            <circle
              cx="70"
              cy="70"
              r="50"
              fill="none"
              stroke="#d1d5db"
              strokeWidth="3"
              opacity="0.3"
            />
            
            {/* Gradient segments */}
            {[...Array(12)].map((_, i) => {
              const angle = (i * 30) - 90
              const rad = (angle * Math.PI) / 180
              const x1 = 70 + 50 * Math.cos(rad)
              const y1 = 70 + 50 * Math.sin(rad)
              const x2 = 70 + 55 * Math.cos(rad)
              const y2 = 70 + 55 * Math.sin(rad)
              
              // Green gradient from light to dark lime
              const opacity = (i + 1) / 12
              const color = i < 10 ? '#84cc16' : '#65a30d'
              
              return (
                <line
                  key={i}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={color}
                  strokeWidth="4"
                  strokeLinecap="round"
                  opacity={opacity}
                />
              )
            })}
          </svg>
          
          {/* Center text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="text-3xl font-bold text-gray-900">97.9%</div>
          </div>
        </div>
      </div>

      <div className="text-center mb-4">
        <p className="text-xs text-gray-600">Overall Model Confidence</p>
      </div>

      <div className="space-y-3 text-xs">
        <div className="flex items-center justify-between">
          <span className="text-gray-600">Avg Scans per day</span>
          <span className="font-semibold text-gray-900">1,240</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-gray-600">Accuracy today</span>
          <span className="font-semibold text-gray-900">98.2%</span>
        </div>
      </div>

      <a href="#" className="text-xs text-gray-600 hover:text-gray-900 mt-4 inline-flex items-center gap-1 font-medium">
        See Details <span>→</span>
      </a>
    </div>
  )
}
