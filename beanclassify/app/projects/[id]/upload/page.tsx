'use client'

import { useState, useRef, useCallback } from 'react'
import { useParams, useSearchParams } from 'next/navigation'
import { Upload, Folder, FolderOpen, Image, FileText, Video, X, QrCode } from 'lucide-react'
import { ProjectLayout } from '@/components/projects/project-layout'
import QRCode from 'react-qr-code'

interface UploadedFile {
  id: string
  name: string
  size: number
  type: string
  preview?: string
}

export default function UploadPage() {
  const params = useParams()
  const searchParams = useSearchParams()
  const projectId = params.id as string
  const projectName = searchParams.get('name') ?? 'Project'

  const [files, setFiles] = useState<UploadedFile[]>([])
  const [isDragging, setIsDragging] = useState(false)
  const [batchName, setBatchName] = useState(
    `Uploaded on ${new Date().toLocaleDateString('en-US', { month: '2-digit', day: '2-digit', year: '2-digit' })} at ${new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }).toLowerCase()}`
  )
  const [tags, setTags] = useState('')
  const [createBatchInstantly, setCreateBatchInstantly] = useState(false)
  const [showQR, setShowQR] = useState(false)

  const fileInputRef = useRef<HTMLInputElement>(null)
  const folderInputRef = useRef<HTMLInputElement>(null)

  const uploadUrl = `${typeof window !== 'undefined' ? window.location.origin : ''}/projects/${projectId}/upload`

  const processFiles = (newFiles: FileList | File[]) => {
    const fileArray = Array.from(newFiles)
    const processed: UploadedFile[] = fileArray.map((file) => ({
      id: `file-${Date.now()}-${Math.random()}`,
      name: file.name,
      size: file.size,
      type: file.type,
      preview: file.type.startsWith('image/') ? URL.createObjectURL(file) : undefined,
    }))
    setFiles((prev) => [...prev, ...processed])
  }

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    if (e.dataTransfer.files.length > 0) processFiles(e.dataTransfer.files)
  }, [])

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => setIsDragging(false)

  const removeFile = (id: string) => setFiles((prev) => prev.filter((f) => f.id !== id))

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
  }

  return (
    <ProjectLayout>
      <div className="flex h-full">

        {/* Main upload area */}
        <div className="flex-1 p-8 overflow-auto">
          <div className="flex items-center gap-3 mb-6">
            <Upload className="w-6 h-6 text-neutral-700" />
            <h1 className="text-2xl font-bold text-neutral-900">Upload</h1>
          </div>

          {/* Batch name + tags */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">Batch Name:</label>
              <input
                value={batchName}
                onChange={(e) => setBatchName(e.target.value)}
                className="w-full px-3 py-2 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">Tags:</label>
              <input
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                placeholder="Search or add tags for images..."
                className="w-full px-3 py-2 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
          </div>

          {/* Create batch instantly */}
          <label className="flex items-center gap-2 mb-5 cursor-pointer">
            <input
              type="checkbox"
              checked={createBatchInstantly}
              onChange={(e) => setCreateBatchInstantly(e.target.checked)}
              className="rounded border-neutral-300 text-amber-600 focus:ring-amber-500"
            />
            <span className="text-sm text-neutral-700">Create batch instantly</span>
          </label>

          {/* Drop zone */}
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            className={`border-2 border-dashed rounded-xl transition-colors ${
              isDragging ? 'border-amber-400 bg-amber-50' : 'border-neutral-300 bg-neutral-50'
            } min-h-[280px] flex flex-col items-center justify-center p-8`}
          >
            <div className="w-14 h-14 rounded-full bg-neutral-200 flex items-center justify-center mb-4">
              <Upload className="w-6 h-6 text-neutral-500" />
            </div>
            <p className="text-base font-semibold text-neutral-700 mb-4">
              Drag and drop file(s) to upload, or:
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-2 px-4 py-2 border border-neutral-300 rounded-lg text-sm font-medium text-neutral-700 bg-white hover:bg-neutral-50 transition-colors"
              >
                <FileText className="w-4 h-4" />
                Select File(s)
              </button>
              <button
                onClick={() => folderInputRef.current?.click()}
                className="flex items-center gap-2 px-4 py-2 border border-neutral-300 rounded-lg text-sm font-medium text-neutral-700 bg-white hover:bg-neutral-50 transition-colors"
              >
                <Folder className="w-4 h-4" />
                Select Folder
              </button>
            </div>

            {/* Supported formats */}
            <div className="mt-6 border border-neutral-200 rounded-lg overflow-hidden w-full max-w-lg">
              <p className="text-xs text-neutral-500 text-center py-2 border-b border-neutral-200 bg-white">
                Supported Formats
              </p>
              <div className="grid grid-cols-4 divide-x divide-neutral-200 bg-white">
                {[
                  { icon: Image, label: 'Images' },
                  { icon: FileText, label: 'Annotations' },
                  { icon: Video, label: 'Videos' },
                  { icon: FileText, label: 'PDFs' },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex flex-col items-center gap-1 py-3 px-2">
                    <Icon className="w-4 h-4 text-neutral-400" />
                    <span className="text-xs text-neutral-500">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Uploaded files list */}
          {files.length > 0 && (
            <div className="mt-6 space-y-2">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-semibold text-neutral-700">{files.length} file(s) ready</h3>
                <button
                  onClick={() => setFiles([])}
                  className="text-xs text-red-500 hover:text-red-700"
                >
                  Clear all
                </button>
              </div>
              {files.map((file) => (
                <div key={file.id} className="flex items-center gap-3 bg-white border border-neutral-200 rounded-lg p-3">
                  {file.preview ? (
                    <img src={file.preview} alt={file.name} className="w-10 h-10 rounded object-cover flex-shrink-0" />
                  ) : (
                    <div className="w-10 h-10 rounded bg-neutral-100 flex items-center justify-center flex-shrink-0">
                      <FileText className="w-5 h-5 text-neutral-400" />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-neutral-800 truncate">{file.name}</p>
                    <p className="text-xs text-neutral-500">{formatSize(file.size)}</p>
                  </div>
                  <button onClick={() => removeFile(file.id)} className="p-1 hover:bg-neutral-100 rounded text-neutral-400 hover:text-red-500 transition-colors">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
              <button className="w-full mt-3 px-4 py-2.5 bg-amber-600 text-white rounded-lg font-medium text-sm hover:bg-amber-700 transition-colors">
                Upload {files.length} file(s)
              </button>
            </div>
          )}

          {/* Hidden inputs */}
          <input ref={fileInputRef} type="file" multiple className="hidden" onChange={(e) => e.target.files && processFiles(e.target.files)} />
          <input ref={folderInputRef} type="file" className="hidden" {...{ webkitdirectory: 'true' } as any} onChange={(e) => e.target.files && processFiles(e.target.files)} />
        </div>

        {/* Right panel */}
        <div className="w-72 border-l border-neutral-200 bg-white p-6 overflow-auto flex-shrink-0">
          <h2 className="text-sm font-semibold text-neutral-900 mb-4">Need images to get started?</h2>

          {/* QR Code card */}
          <div className="border border-neutral-200 rounded-xl p-4 mb-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-neutral-100 rounded-lg flex items-center justify-center">
                <QrCode className="w-4 h-4 text-neutral-600" />
              </div>
              <p className="text-sm font-semibold text-neutral-900">Upload data from your phone</p>
            </div>
            <p className="text-xs text-neutral-500 mb-3">
              Scan the QR code to upload images and videos from your phone directly to your project.
            </p>
            <div className="flex justify-center p-3 bg-white border border-neutral-100 rounded-lg">
              <QRCode value={uploadUrl} size={120} />
            </div>
            <p className="text-xs text-neutral-400 text-center mt-2 break-all">{uploadUrl}</p>
          </div>

          {/* Roboflow Universe card */}
          <div className="border border-neutral-200 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-neutral-100 rounded-lg flex items-center justify-center">
                <FolderOpen className="w-4 h-4 text-neutral-600" />
              </div>
              <p className="text-sm font-semibold text-neutral-900">Search on Roboflow Universe</p>
            </div>
            <p className="text-xs text-neutral-500 mb-3">
              Search across 600k datasets and 400 million images in the world's largest platform for computer vision data.
            </p>
            <div className="flex gap-2">
              <input
                placeholder="Search for images"
                className="flex-1 px-3 py-2 border border-neutral-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
              <button className="px-3 py-2 bg-neutral-900 text-white rounded-lg text-xs hover:bg-neutral-800 transition-colors">→</button>
            </div>
          </div>
        </div>
      </div>
    </ProjectLayout>
  )
}