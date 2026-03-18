'use client'

import { useState } from 'react'
import { Sidebar } from '@/components/sidebar'
import { ClassifyHeader } from '@/components/classify/classify-header'
import { CaptureUI } from '@/components/classify/capture-ui'
import { CapturedLogs } from '@/components/classify/captured-logs'
import { LogDetailDialog } from '@/components/classify/log-detail-dialog'

export interface CaptureLog {
  id: string
  batchName: string
  totalBeans: number
  defectsFound: number
  defectType: string[]
  timestamp: Date
  status: 'processing' | 'completed' | 'failed'
  confidence: number
  annotatedImage?: string   // ← add this
  imageUrl?: string
  details?: {
    majorDefects: number
    minorDefects: number
    notes: string
  }
}

export default function ClassifyPage() {
  const [logs, setLogs] = useState<CaptureLog[]>([])
  const [selectedLog, setSelectedLog] = useState<CaptureLog | null>(null)
  const [showDetailDialog, setShowDetailDialog] = useState(false)

  

    // In page.tsx handleCapture
    const handleCapture = (result: {
      totalBeans: number
      defectsFound: number
      defectTypes: string[]
      confidence: number
      annotatedImage: string
    }) => {
      const newLog: CaptureLog = {
        id: `log-${Date.now()}`,
        batchName: `Batch ${logs.length + 1}`,
        totalBeans: result.totalBeans,
        defectsFound: result.defectsFound,
        defectType: result.defectTypes,
        confidence: result.confidence,
        annotatedImage: result.annotatedImage,   // ← store it
        timestamp: new Date(),
        status: 'completed',
        details: {
          majorDefects: 0,
          minorDefects: result.defectsFound,
          notes: 'Analysis completed by YOLO model'
        }
      }
      setLogs([newLog, ...logs])
    }

  const handleLogClick = (log: CaptureLog) => {
    setSelectedLog(log)
    setShowDetailDialog(true)
  }

  const handleDeleteLog = (logId: string) => {
    setLogs(logs.filter(log => log.id !== logId))
  }

  return (
    <div className="flex h-screen bg-neutral-50">
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* overflow-hidden here — no more full-page scroll */}
        <div className="flex-1 overflow-hidden">
          <div className="h-full px-6 py-8">

            <div className="grid grid-cols-5 gap-6 h-[calc(100vh-64px)] ">
              {/* Left: Capture UI (60%) */}
              <div className="col-span-3 flex flex-col min-h-0">
                <CaptureUI onCapture={handleCapture} />
              </div>

              {/* Right: Captured Logs (40%) — scrolls internally */}
              <div className="col-span-2 flex flex-col min-h-0">
                <CapturedLogs
                  logs={logs}
                  onLogClick={handleLogClick}
                  onDeleteLog={handleDeleteLog}
                />
              </div>
            </div>

          </div>
        </div>
      </div>

      <LogDetailDialog
        open={showDetailDialog}
        onOpenChange={setShowDetailDialog}
        log={selectedLog}
      />
    </div>
  )
}