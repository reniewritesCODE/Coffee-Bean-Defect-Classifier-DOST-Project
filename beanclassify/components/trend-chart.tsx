'use client'

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts'
import { Info, Filter, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'

const data = [
  { month: 'JAN', defects: 8200, prev: 9000 },
  { month: 'FEB', defects: 7800, prev: 8500 },
  { month: 'MAR', defects: 7200, prev: 8100 },
  { month: 'APR', defects: 6800, prev: 7600 },
  { month: 'MAY', defects: 5200, prev: 6800 },
  { month: 'JUN', defects: 5600, prev: 6200 },
]

export function TrendChart() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-semibold text-gray-900">Defects Trend over time</h3>
          <button className="p-1 hover:bg-gray-100 rounded text-gray-400 transition-colors">
            <Info className="w-4 h-4" />
          </button>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            className="text-xs h-8 gap-1 rounded-lg border-gray-200"
          >
            This Year
            <ChevronDown className="w-3 h-3" />
          </Button>
          <button className="p-1 hover:bg-gray-100 rounded text-gray-400 transition-colors">
            <Filter className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="mb-4">
        <p className="text-2xl font-bold text-gray-900">-4.5%</p>
        <p className="text-xs text-lime-600 mt-1">+0.4% from last batch</p>
      </div>

      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 12, fill: '#9ca3af' }}
            axisLine={{ stroke: '#e5e7eb' }}
          />
          <YAxis
            tick={{ fontSize: 12, fill: '#9ca3af' }}
            axisLine={{ stroke: '#e5e7eb' }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#fff',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            }}
            labelStyle={{ color: '#1f2937' }}
          />
          <ReferenceLine x="MAY" stroke="#84cc16" strokeWidth={2} />
          <Line
            type="monotone"
            dataKey="defects"
            stroke="#84cc16"
            strokeWidth={2.5}
            dot={false}
            isAnimationActive={false}
          />
          <Line
            type="monotone"
            dataKey="prev"
            stroke="#d1d5db"
            strokeWidth={1}
            dot={false}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
