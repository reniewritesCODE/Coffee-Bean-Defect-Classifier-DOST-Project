'use client'

import { CaptureLog } from '@/app/classify/page'
import { Trash2, ChevronRight, Check, AlertCircle, Clock } from 'lucide-react'

interface CapturedLogsProps {
  logs: CaptureLog[]
  onLogClick: (log: CaptureLog) => void
  onDeleteLog: (logId: string) => void
}

export function CapturedLogs({ logs, onLogClick, onDeleteLog }: CapturedLogsProps) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <Check className="w-4 h-4 text-green-600" />
      case 'processing': return <Clock className="w-4 h-4 text-amber-600" />
      case 'failed': return <AlertCircle className="w-4 h-4 text-red-600" />
      default: return null
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-50 border-green-200'
      case 'processing': return 'bg-amber-50 border-amber-200'
      case 'failed': return 'bg-red-50 border-red-200'
      default: return 'bg-neutral-50 border-neutral-200'
    }
  }

  const getStatusText = (status: string) =>
    status.charAt(0).toUpperCase() + status.slice(1)

  if (logs.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-neutral-200 flex flex-col items-center justify-center h-full">
        <div className="text-center">
          <div className="w-16 h-16 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-8 h-8 text-neutral-400" />
          </div>
          <h3 className="text-lg font-semibold text-neutral-900 mb-2">No Captures Yet</h3>
          <p className="text-neutral-600 text-sm">
            Start by capturing your first batch of coffee beans on the left
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-neutral-200 h-full flex flex-col overflow-hidden">
      <h2 className="text-lg font-semibold text-neutral-900 mb-4 flex-shrink-0">
        Captured Logs ({logs.length})
      </h2>

      <div className="space-y-3 overflow-y-auto flex-1 pr-1">
        {logs.map((log) => (
          <div
            key={log.id}
            onClick={() => onLogClick(log)}
            className={`rounded-xl border transition-all cursor-pointer hover:shadow-md overflow-hidden ${getStatusColor(log.status)}`}
          >
            {/* Annotated image thumbnail */}
            {log.annotatedImage && (
              <div className="w-full h-36 bg-neutral-100 overflow-hidden">
                <img
                  src={log.annotatedImage}
                  alt={`${log.batchName} capture`}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="p-4">
              {/* Header row */}
              <div className="flex items-center gap-3 mb-3">
                {getStatusIcon(log.status)}
                <h3 className="font-semibold text-neutral-900 flex-1 truncate">
                  {log.batchName}
                </h3>
                <span className="text-xs font-medium px-2 py-1 rounded-full bg-white border border-neutral-300 text-neutral-700 whitespace-nowrap">
                  {getStatusText(log.status)}
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    onDeleteLog(log.id)
                  }}
                  className="p-1.5 text-neutral-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  title="Delete log"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-3 mb-3">
                <div>
                  <p className="text-xs font-medium text-neutral-500">Total Beans</p>
                  <p className="text-sm font-semibold text-neutral-900">
                    {log.totalBeans.toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-neutral-500">Defects Found</p>
                  <p className="text-sm font-semibold text-neutral-900">{log.defectsFound}</p>
                </div>
              </div>

              {/* Defect type pills */}
              {log.defectType.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {log.defectType.slice(0, 3).map((type) => (
                    <span
                      key={type}
                      className="inline-block px-2 py-0.5 text-xs font-medium bg-white border border-neutral-300 rounded-md text-neutral-700"
                    >
                      {type}
                    </span>
                  ))}
                  {log.defectType.length > 3 && (
                    <span className="inline-block px-2 py-0.5 text-xs font-medium bg-white border border-neutral-300 rounded-md text-neutral-500">
                      +{log.defectType.length - 3} more
                    </span>
                  )}
                </div>
              )}

              {/* Footer */}
              <div className="flex items-center justify-between pt-3 border-t border-neutral-200 border-opacity-60">
                <span className="text-xs text-neutral-500">
                  {log.timestamp.toLocaleDateString()} at{' '}
                  {log.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  {' · '}
                  <span className="font-medium">{log.confidence.toFixed(1)}% conf.</span>
                </span>
                <ChevronRight className="w-4 h-4 text-neutral-400" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}