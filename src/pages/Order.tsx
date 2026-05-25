import React, { useCallback, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { UploadCloud, File, X, Plus, Minus, Check } from 'lucide-react'
type FileItem = {
  id: string
  name: string
  size: number
  pages: number
}
export function Order() {
  const navigate = useNavigate()
  const [isDragging, setIsDragging] = useState(false)
  const [files, setFiles] = useState<FileItem[]>([])
  // Options State
  const [printType, setPrintType] = useState<'bw' | 'color'>('bw')
  const [paperSize, setPaperSize] = useState('A4')
  const [copies, setCopies] = useState(1)
  const [doubleSided, setDoubleSided] = useState(false)
  const [finishing, setFinishing] = useState({
    binding: false,
    stapling: false,
    lamination: false,
  })
  // Mock drag & drop handlers
  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])
  const onDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])
  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const newFiles = Array.from(e.dataTransfer.files).map((file) => ({
        id: Math.random().toString(36).substring(7),
        name: file.name,
        size: file.size,
        pages: Math.floor(Math.random() * 20) + 1, // Mock page count
      }))
      setFiles((prev) => [...prev, ...newFiles])
    }
  }, [])
  const removeFile = (id: string) => {
    setFiles(files.filter((f) => f.id !== id))
  }
  // Pricing Logic
  const price = useMemo(() => {
    let total = 0
    const totalPages = files.reduce((acc, file) => acc + file.pages, 0) || 1 // Default to 1 for demo if no files
    const basePrice = printType === 'bw' ? 0.1 : 0.5
    const sizeMultiplier =
      paperSize === 'A4'
        ? 1
        : paperSize === 'F4'
          ? 1.1
          : paperSize === 'Letter'
            ? 1
            : 1.2
    const sideMultiplier = doubleSided ? 0.8 : 1 // Discount for double sided per page
    total += totalPages * basePrice * sizeMultiplier * sideMultiplier
    if (finishing.binding) total += 3.0
    if (finishing.stapling) total += 0.5
    if (finishing.lamination) total += totalPages * 1.0
    return (total * copies).toFixed(2)
  }, [files, printType, paperSize, copies, doubleSided, finishing])
  const handlePlaceOrder = () => {
    if (files.length === 0) {
      alert('Please upload at least one file.')
      return
    }
    navigate('/tracking')
  }
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">
          Configure your print
        </h1>
        <p className="text-slate-600">
          Upload documents and choose your preferences.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Column: Upload & Options */}
        <div className="lg:col-span-2 space-y-8">
          {/* Upload Zone */}
          <div
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onDrop={onDrop}
            className={`relative border-2 border-dashed rounded-3xl p-12 text-center transition-all ${isDragging ? 'border-brand-400 bg-brand-50' : 'border-slate-200 bg-white hover:border-brand-300 hover:bg-slate-50'}`}
          >
            <div className="w-16 h-16 mx-auto bg-brand-100 rounded-full flex items-center justify-center mb-4">
              <UploadCloud className="w-8 h-8 text-brand-500" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">
              Drag & drop your files here
            </h3>
            <p className="text-slate-500 mb-6">
              Supports PDF, DOCX, PPTX (Max 50MB)
            </p>
            <button className="px-6 py-2.5 bg-white border border-slate-200 rounded-full text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50 transition-colors">
              Browse Files
            </button>
          </div>

          {/* File List */}
          <AnimatePresence>
            {files.length > 0 && (
              <motion.div
                initial={{
                  opacity: 0,
                  height: 0,
                }}
                animate={{
                  opacity: 1,
                  height: 'auto',
                }}
                exit={{
                  opacity: 0,
                  height: 0,
                }}
                className="space-y-3"
              >
                <h4 className="font-semibold text-slate-900">
                  Uploaded Files ({files.length})
                </h4>
                {files.map((file) => (
                  <motion.div
                    key={file.id}
                    initial={{
                      opacity: 0,
                      x: -20,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                    }}
                    exit={{
                      opacity: 0,
                      scale: 0.95,
                    }}
                    className="flex items-center justify-between p-4 bg-white rounded-2xl border border-slate-100 shadow-sm"
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-brand-50 rounded-lg">
                        <File className="w-6 h-6 text-brand-500" />
                      </div>
                      <div>
                        <p className="font-medium text-slate-900 text-sm">
                          {file.name}
                        </p>
                        <p className="text-xs text-slate-500">
                          {(file.size / 1024 / 1024).toFixed(2)} MB •{' '}
                          {file.pages} pages
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => removeFile(file.id)}
                      className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Options Panel */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-card space-y-8">
            {/* Print Type */}
            <div>
              <h4 className="font-semibold text-slate-900 mb-4">Print Type</h4>
              <div className="flex p-1 bg-slate-100 rounded-xl">
                <button
                  onClick={() => setPrintType('bw')}
                  className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all ${printType === 'bw' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  Black & White
                </button>
                <button
                  onClick={() => setPrintType('color')}
                  className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all ${printType === 'color' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  Color
                </button>
              </div>
            </div>

            {/* Paper Size */}
            <div>
              <h4 className="font-semibold text-slate-900 mb-4">Paper Size</h4>
              <div className="flex flex-wrap gap-3">
                {['A4', 'F4', 'Letter', 'Legal'].map((size) => (
                  <button
                    key={size}
                    onClick={() => setPaperSize(size)}
                    className={`px-5 py-2 rounded-full text-sm font-medium transition-all border ${paperSize === size ? 'bg-brand-50 border-brand-200 text-brand-700' : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-8">
              {/* Copies */}
              <div>
                <h4 className="font-semibold text-slate-900 mb-4">Copies</h4>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setCopies(Math.max(1, copies - 1))}
                    className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-slate-200 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-12 text-center font-bold text-lg text-slate-900">
                    {copies}
                  </span>
                  <button
                    onClick={() => setCopies(copies + 1)}
                    className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-slate-200 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Double Sided */}
              <div>
                <h4 className="font-semibold text-slate-900 mb-4">Layout</h4>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <div
                    className={`w-6 h-6 rounded border flex items-center justify-center transition-colors ${doubleSided ? 'bg-brand-400 border-brand-400' : 'bg-white border-slate-300 group-hover:border-brand-300'}`}
                  >
                    {doubleSided && <Check className="w-4 h-4 text-white" />}
                  </div>
                  <span className="text-slate-700 font-medium select-none">
                    Double-sided printing
                  </span>
                </label>
              </div>
            </div>

            {/* Finishing */}
            <div>
              <h4 className="font-semibold text-slate-900 mb-4">
                Finishing Options
              </h4>
              <div className="space-y-3">
                {[
                  {
                    id: 'binding',
                    label: 'Spiral Binding (+$3.00)',
                  },
                  {
                    id: 'stapling',
                    label: 'Stapling (+$0.50)',
                  },
                  {
                    id: 'lamination',
                    label: 'Lamination (+$1.00/page)',
                  },
                ].map((option) => (
                  <label
                    key={option.id}
                    className="flex items-center gap-3 cursor-pointer group"
                  >
                    <div
                      className={`w-6 h-6 rounded border flex items-center justify-center transition-colors ${finishing[option.id as keyof typeof finishing] ? 'bg-brand-400 border-brand-400' : 'bg-white border-slate-300 group-hover:border-brand-300'}`}
                    >
                      {finishing[option.id as keyof typeof finishing] && (
                        <Check className="w-4 h-4 text-white" />
                      )}
                    </div>
                    <span className="text-slate-700 font-medium select-none">
                      {option.label}
                    </span>
                    <input
                      type="checkbox"
                      className="hidden"
                      checked={finishing[option.id as keyof typeof finishing]}
                      onChange={(e) =>
                        setFinishing((prev) => ({
                          ...prev,
                          [option.id]: e.target.checked,
                        }))
                      }
                    />
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Summary & Price */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-card">
            <h3 className="text-xl font-bold text-slate-900 mb-6">
              Order Summary
            </h3>

            <div className="space-y-4 mb-6 pb-6 border-b border-slate-100 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Files</span>
                <span className="font-medium text-slate-900">
                  {files.length}
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Total Pages</span>
                <span className="font-medium text-slate-900">
                  {files.reduce((acc, file) => acc + file.pages, 0) || 0}
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Print Type</span>
                <span className="font-medium text-slate-900">
                  {printType === 'bw' ? 'B&W' : 'Color'}
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Paper Size</span>
                <span className="font-medium text-slate-900">{paperSize}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Copies</span>
                <span className="font-medium text-slate-900">{copies}</span>
              </div>
            </div>

            <div className="flex items-end justify-between mb-8">
              <span className="text-slate-600 font-medium">
                Estimated Total
              </span>
              <motion.div
                key={price}
                initial={{
                  scale: 1.1,
                  color: '#f85a6b',
                }}
                animate={{
                  scale: 1,
                  color: '#0f172a',
                }}
                className="text-3xl font-extrabold"
              >
                ${price}
              </motion.div>
            </div>

            <button
              onClick={handlePlaceOrder}
              disabled={files.length === 0}
              className="w-full py-4 rounded-full bg-brand-400 text-white font-bold text-lg shadow-soft hover:shadow-lg hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:shadow-none"
            >
              Place Order
            </button>
            {files.length === 0 && (
              <p className="text-center text-xs text-slate-400 mt-3">
                Upload a file to continue
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
