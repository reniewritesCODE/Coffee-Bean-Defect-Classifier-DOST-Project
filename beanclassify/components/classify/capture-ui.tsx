'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { Camera, Upload, AlertCircle, Loader, Zap } from 'lucide-react'

interface Detection {
  label: string
  confidence: number
}

interface AnalysisResult {
  totalBeans: number
  defectsFound: number
  defectTypes: string[]
  confidence: number
  annotatedImage: string
}

interface CaptureUIProps {
  onCapture: (result: AnalysisResult) => void
}

export function CaptureUI({ onCapture }: CaptureUIProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)       // hidden — for grabbing frames
  const overlayRef = useRef<HTMLCanvasElement>(null)      // visible — shows annotated feed
  const streamRef = useRef<MediaStream | null>(null)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)
  const isProcessingRef = useRef(false)                   // prevents overlapping requests

  const [cameraActive, setCameraActive] = useState(false)
  const [error, setError] = useState('')
  const [isCapturing, setIsCapturing] = useState(false)
  const [liveDetections, setLiveDetections] = useState<Detection[]>([])
  const [isLiveRunning, setIsLiveRunning] = useState(false)
  const [fps, setFps] = useState(0)
  const fpsRef = useRef({ count: 0, last: Date.now() })

  useEffect(() => {
    startCamera()
    return () => {
      killStream()
      stopLiveDetection()
    }
  }, [])

  const killStream = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(t => t.stop())
      streamRef.current = null
    }
    if (videoRef.current) videoRef.current.srcObject = null
    setCameraActive(false)
    setLiveDetections([])
  }

  const startCamera = async () => {
    try {
      setError('')
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } }
      })
      streamRef.current = stream
      const video = videoRef.current
      if (!video) return
      video.srcObject = stream

      const onReady = () => {
        video.play().catch(() => {})
        setCameraActive(true)

        // Size the overlay canvas to match the video
        if (overlayRef.current) {
          overlayRef.current.width = video.videoWidth || 1280
          overlayRef.current.height = video.videoHeight || 720
        }
      }

      if (video.readyState >= 2) onReady()
      else video.addEventListener('canplay', onReady, { once: true })

    } catch {
      setError('Unable to access camera. Please check permissions.')
    }
  }

  // Sends one frame to /api/preview and draws the annotated result on the overlay canvas
  const runPreviewFrame = useCallback(async () => {
    if (isProcessingRef.current) return
    if (!videoRef.current || !canvasRef.current || !overlayRef.current) return
    if (videoRef.current.readyState < 2) return
  
    isProcessingRef.current = true
  
    try {
      const video = videoRef.current
      const canvas = canvasRef.current
  
      // Send a small frame to backend — faster inference
      canvas.width = 416
      canvas.height = Math.round(video.videoHeight * (416 / video.videoWidth))
      canvas.getContext('2d')?.drawImage(video, 0, 0, canvas.width, canvas.height)
  
      const blob = await new Promise<Blob | null>(res =>
        canvas.toBlob(res, 'image/jpeg', 0.5)
      )
      if (!blob) return
  
      const formData = new FormData()
      formData.append('file', blob, 'frame.jpg')
  
      const res = await fetch('/api/preview', { method: 'POST', body: formData })
      const { boxes } = await res.json()
  
      // Draw boxes directly on overlay canvas — no image transfer
      const overlay = overlayRef.current
      const ctx = overlay.getContext('2d')
      if (!ctx) return
  
      overlay.width = video.videoWidth
      overlay.height = video.videoHeight
      ctx.clearRect(0, 0, overlay.width, overlay.height)
  
      for (const box of boxes) {
        const x = box.x1 * overlay.width
        const y = box.y1 * overlay.height
        const w = (box.x2 - box.x1) * overlay.width
        const h = (box.y2 - box.y1) * overlay.height
  
        // Bounding box
        ctx.strokeStyle = '#22c55e'
        ctx.lineWidth = 2
        ctx.strokeRect(x, y, w, h)
  
        // Label pill background
        const label = `${box.label} ${box.confidence}%`
        ctx.font = 'bold 13px sans-serif'
        const textWidth = ctx.measureText(label).width
        ctx.fillStyle = '#22c55e'
        ctx.fillRect(x, y - 22, textWidth + 10, 22)
  
        // Label text
        ctx.fillStyle = '#ffffff'
        ctx.fillText(label, x + 5, y - 6)
      }
  
      // Update detection list in sidebar
      setLiveDetections(boxes.map((b: { label: string; confidence: number }) => ({
        label: b.label,
        confidence: b.confidence,
      })))
  
      // FPS counter
      fpsRef.current.count++
      const now = Date.now()
      if (now - fpsRef.current.last >= 1000) {
        setFps(fpsRef.current.count)
        fpsRef.current = { count: 0, last: now }
      }
  
    } catch {
      // silently skip failed frames
    } finally {
      isProcessingRef.current = false
    }
  }, [])

  const startLiveDetection = () => {
    if (intervalRef.current) return
    setIsLiveRunning(true)
    intervalRef.current = setInterval(runPreviewFrame, 300) // ~3 fps, adjust as needed
  }

  const stopLiveDetection = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
    setIsLiveRunning(false)
    setLiveDetections([])
    setFps(0)

    // Clear overlay
    const ctx = overlayRef.current?.getContext('2d')
    if (ctx && overlayRef.current) {
      ctx.clearRect(0, 0, overlayRef.current.width, overlayRef.current.height)
    }
  }

  const handleCapture = async () => {
    if (!videoRef.current || !canvasRef.current) return
    setIsCapturing(true)
    setError('')
    stopLiveDetection()

    const video = videoRef.current
    const canvas = canvasRef.current
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    canvas.getContext('2d')?.drawImage(video, 0, 0)

    canvas.toBlob(async (blob) => {
      if (!blob) { setIsCapturing(false); return }

      const formData = new FormData()
      formData.append('file', blob, 'capture.jpg')

      try {
        const res = await fetch('/api/analyze', { method: 'POST', body: formData })
        const data = await res.json()
        onCapture(data)
      } catch {
        setError('Analysis failed. Please try again.')
      } finally {
        setIsCapturing(false)
      }
    }, 'image/jpeg', 0.9)
  }

  

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-neutral-200 h-full flex flex-col">
      <div className="space-y-4 flex-1 flex flex-col">

        {/* Camera + overlay stack */}
        <div className="bg-black rounded-xl overflow-hidden flex-1 relative min-h-[300px]">

          {/* Raw video feed (always underneath) */}
          <video
            ref={videoRef}
            autoPlay playsInline muted
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Annotated overlay canvas (drawn on top when live detection is on) */}
          <canvas
            ref={overlayRef}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-200 ${
              isLiveRunning ? 'opacity-100' : 'opacity-0'
            }`}
          />

          {/* Hidden capture canvas */}
          <canvas ref={canvasRef} className="hidden" />

          {/* Placeholder */}
          {!cameraActive && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
              <Camera className="w-16 h-16 text-neutral-400" />
              <p className="text-neutral-500 text-sm">Camera starting...</p>
            </div>
          )}

          {/* Live badge */}
          {cameraActive && (
            <div className="absolute top-3 left-3 flex items-center gap-2">
              <div className="flex items-center gap-1.5 bg-black bg-opacity-60 text-white px-3 py-1.5 rounded-lg text-xs font-medium">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                LIVE
              </div>
              {isLiveRunning && (
                <div className="bg-black bg-opacity-60 text-white px-2 py-1.5 rounded-lg text-xs font-medium">
                  {fps} fps
                </div>
              )}
            </div>
          )}

          {/* Live detection labels — top right */}
          {isLiveRunning && liveDetections.length > 0 && (
            <div className="absolute top-3 right-3 flex flex-col gap-1 max-w-[160px]">
              {liveDetections.slice(0, 6).map((d, i) => (
                <div key={i} className="bg-black bg-opacity-70 text-white px-2 py-1 rounded text-xs flex justify-between gap-2">
                  <span className="truncate">{d.label}</span>
                  <span className="text-lime-400 shrink-0">{d.confidence}%</span>
                </div>
              ))}
              {liveDetections.length > 6 && (
                <div className="bg-black bg-opacity-70 text-white px-2 py-1 rounded text-xs text-center">
                  +{liveDetections.length - 6} more
                </div>
              )}
            </div>
          )}
        </div>

        {/* Error */}
        {error && (
          <div className="flex items-start gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
            <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        {/* Buttons */}
        <div className="grid grid-cols-2 gap-3">
        
          {/* Capture & analyze */}
          <button
            onClick={handleCapture}
            disabled={!cameraActive || isCapturing}
            className="px-4 py-3 bg-amber-600 text-white rounded-lg text-sm font-medium hover:bg-amber-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isCapturing ? (
              <><Loader className="w-4 h-4 animate-spin" /> Analyzing...</>
            ) : (
              <><Upload className="w-4 h-4" /> Capture & Analyze</>
            )}
          </button>

            {/* Live detection toggle */}
            <button
            onClick={isLiveRunning ? stopLiveDetection : startLiveDetection}
            disabled={!cameraActive}
            className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed ${
              isLiveRunning
                ? 'bg-red-100 text-red-700 hover:bg-red-200 border border-red-200'
                : 'bg-neutral-600 text-neutral-50 hover:bg-neutral-00 border border-neutral-200'
            }`}
          >
            <Zap className={`w-4 h-4 ${isLiveRunning ? 'fill-red-500 text-red-500' : ''}`} />
            {isLiveRunning ? 'Stop Live' : 'Live Detect'}
          </button>

        </div>

      </div>
    </div>
  )
}