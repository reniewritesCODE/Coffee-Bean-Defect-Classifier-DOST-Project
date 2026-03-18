'use client'

import { CaptureLog } from '@/app/classify/page'
import { Check, Clock, AlertCircle } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'

interface LogDetailDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  log: CaptureLog | null
}

export function LogDetailDialog({ open, onOpenChange, log }: LogDetailDialogProps) {
  if (!log) return null

  const getStatusIcon = () => {
    switch (log.status) {
      case 'completed': return <Check className="w-5 h-5 text-green-600" />
      case 'processing': return <Clock className="w-5 h-5 text-amber-600" />
      case 'failed': return <AlertCircle className="w-5 h-5 text-red-600" />
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-white border border-neutral-200 shadow-lg rounded-2xl p-0 overflow-hidden max-h-[90vh] flex flex-col">

        {/* Header */}
        <DialogHeader className="px-6 pt-6 pb-4 border-b border-neutral-100 flex-shrink-0">
          <DialogTitle className="flex items-center gap-2 text-neutral-900 text-base font-semibold">
            {getStatusIcon()}
            {log.batchName} — Analysis Details
          </DialogTitle>
        </DialogHeader>

        {/* Scrollable body */}
        <div className="overflow-y-auto flex-1">

          {/* Annotated image */}
          {log.annotatedImage && (
            <div className="w-full bg-neutral-950">
              <img
                src={log.annotatedImage}
                alt={`${log.batchName} annotated`}
                className="w-full object-contain max-h-72"
              />
            </div>
          )}

          <div className="px-6 py-5 space-y-5">

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-neutral-50 border border-neutral-200 rounded-xl p-4">
                <p className="text-xs font-medium text-neutral-500 uppercase tracking-wide mb-1">Total Beans</p>
                <p className="text-2xl font-bold text-neutral-900">{log.totalBeans.toLocaleString()}</p>
              </div>
              <div className="bg-red-50 border border-red-100 rounded-xl p-4">
                <p className="text-xs font-medium text-neutral-500 uppercase tracking-wide mb-1">Defects Found</p>
                <p className="text-2xl font-bold text-red-600">{log.defectsFound}</p>
              </div>
              <div className="bg-green-50 border border-green-100 rounded-xl p-4">
                <p className="text-xs font-medium text-neutral-500 uppercase tracking-wide mb-1">Confidence</p>
                <p className="text-2xl font-bold text-green-600">{log.confidence.toFixed(1)}%</p>
              </div>
            </div>

            {/* Defect Breakdown */}
            {log.details && (
              <div className="border border-neutral-200 rounded-xl p-4 space-y-3">
                <h3 className="text-sm font-semibold text-neutral-900">Defect Breakdown</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-neutral-500 mb-1">Major Defects</p>
                    <p className="text-xl font-bold text-red-600">{log.details.majorDefects}</p>
                  </div>
                  <div>
                    <p className="text-xs text-neutral-500 mb-1">Minor Defects</p>
                    <p className="text-xl font-bold text-orange-500">{log.details.minorDefects}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Defect Types */}
            {log.defectType.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-sm font-semibold text-neutral-900">Detected Defect Types</h3>
                <div className="flex flex-wrap gap-2">
                  {log.defectType.map((type) => (
                    <span
                      key={type}
                      className="px-3 py-1.5 bg-amber-50 border border-amber-200 rounded-lg text-xs font-medium text-amber-800"
                    >
                      {type}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Analysis Notes */}
            {log.details?.notes && (
              <div className="border border-neutral-200 rounded-xl p-4">
                <h3 className="text-sm font-semibold text-neutral-900 mb-1">Analysis Notes</h3>
                <p className="text-sm text-neutral-600">{log.details.notes}</p>
              </div>
            )}

            {/* Meta */}
            <div className="border-t border-neutral-100 pt-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-neutral-500">Captured at</span>
                <span className="font-medium text-neutral-900">{log.timestamp.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">Analysis Status</span>
                <span className={`font-medium ${
                  log.status === 'completed' ? 'text-green-600' :
                  log.status === 'processing' ? 'text-amber-600' : 'text-red-600'
                }`}>
                  {log.status.charAt(0).toUpperCase() + log.status.slice(1)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">Log ID</span>
                <span className="font-mono text-neutral-400 text-xs">{log.id}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-1">
              <button className="flex-1 px-4 py-2.5 bg-amber-600 text-white rounded-lg font-medium text-sm hover:bg-amber-700 transition-colors">
                Export Report
              </button>
              <button
                onClick={() => onOpenChange(false)}
                className="flex-1 px-4 py-2.5 border border-neutral-200 text-neutral-700 rounded-lg font-medium text-sm hover:bg-neutral-50 transition-colors"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}