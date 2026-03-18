import { Info } from 'lucide-react'
import { ReactNode } from 'react'

interface MetricCardProps {
  title: string
  value: string
  subtitle: string
  subtitleColor?: string
  info?: boolean
  showDetails?: boolean
  children?: ReactNode
}

export function MetricCard({
  title,
  value,
  subtitle,
  subtitleColor = 'text-gray-500',
  info = false,
  showDetails = false,
  children
}: MetricCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 flex flex-col">
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
        {info && (
          <button className="p-1 hover:bg-gray-100 rounded text-gray-400 transition-colors">
            <Info className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="flex items-end justify-between">
        <div className="flex-1">
          <p className="text-3xl font-bold text-gray-900">{value}</p>
          <p className={`text-xs mt-1 ${subtitleColor}`}>{subtitle}</p>
        </div>
        {children && <div className="flex-shrink-0">{children}</div>}
      </div>

      {showDetails && (
        <a href="#" className="text-xs text-gray-600 hover:text-gray-900 mt-4 inline-flex items-center gap-1 font-medium">
          See Details <span>→</span>
        </a>
      )}
    </div>
  )
}
