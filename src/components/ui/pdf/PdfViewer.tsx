import { useState } from 'react'
import { Document, Page, pdfjs } from 'react-pdf'
import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut, Download, FileText } from 'lucide-react'

pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.js`

interface PdfViewerProps {
  file: string
  fileName?: string
  className?: string
}

const ZOOM_LEVELS = [0.5, 0.75, 1, 1.25, 1.5]

const PdfViewer = ({ file, fileName = 'File name', className }: PdfViewerProps) => {
  const [numPages, setNumPages] = useState<number>(1)
  const [pageNumber, setPageNumber] = useState<number>(1)
  const [zoom, setZoom] = useState<number>(1)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState<boolean>(true)

  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    setNumPages(numPages)
    setPageNumber(1)
    setLoading(false)
    setError(null)
  }

  const onDocumentLoadError = (err: any) => {
    setError('Failed to load PDF.')
    setLoading(false)
  }

  const handleZoom = (val: number) => {
    setZoom(val)
  }

  const handleDownload = () => {
    const link = document.createElement('a')
    link.href = file
    link.download = fileName
    link.click()
  }

  return (
    <div className={`bg-[#23272e] rounded-lg flex flex-col items-center justify-center p-0 ${className || ''}`}>
      {/* Header Bar */}
      <div className='w-full flex items-center justify-between px-4 py-2 bg-[#23272e] rounded-t-lg border-b border-[#353942] sticky top-0 z-10'>
        {/* File name */}
        <div className='flex items-center gap-2 text-white font-medium text-base'>
          <FileText className='w-5 h-5 text-white' />
          <span className='truncate max-w-[180px]'>{fileName}</span>
        </div>
        {/* Center controls */}
        <div className='flex items-center gap-2'>
          {/* Prev */}
          <button
            className='p-1 rounded hover:bg-[#353942] disabled:opacity-50'
            onClick={() => setPageNumber((p) => Math.max(1, p - 1))}
            disabled={pageNumber <= 1}
            title='Previous page'
          >
            <ChevronLeft className='w-5 h-5 text-white' />
          </button>
          {/* Page X / Y */}
          <span className='text-white text-sm min-w-[60px] text-center'>
            {pageNumber} / {numPages}
          </span>
          {/* Next */}
          <button
            className='p-1 rounded hover:bg-[#353942] disabled:opacity-50'
            onClick={() => setPageNumber((p) => Math.min(numPages, p + 1))}
            disabled={pageNumber >= numPages}
            title='Next page'
          >
            <ChevronRight className='w-5 h-5 text-white' />
          </button>
          {/* Zoom out */}
          <button
            className='p-1 rounded hover:bg-[#353942] disabled:opacity-50 ml-4'
            onClick={() => setZoom((z) => Math.max(...ZOOM_LEVELS.filter((l) => l < z)))}
            disabled={zoom <= Math.min(...ZOOM_LEVELS)}
            title='Zoom out'
          >
            <ZoomOut className='w-5 h-5 text-white' />
          </button>
          {/* Zoom select */}
          <select
            className='bg-[#23272e] text-white border border-[#353942] rounded px-2 py-1 text-sm focus:outline-none'
            value={zoom}
            onChange={(e) => handleZoom(Number(e.target.value))}
            style={{ width: 60 }}
            title='Zoom'
          >
            {ZOOM_LEVELS.map((z) => (
              <option key={z} value={z}>
                {Math.round(z * 100)}%
              </option>
            ))}
          </select>
          {/* Zoom in */}
          <button
            className='p-1 rounded hover:bg-[#353942] disabled:opacity-50'
            onClick={() => setZoom((z) => Math.min(...ZOOM_LEVELS.filter((l) => l > z)))}
            disabled={zoom >= Math.max(...ZOOM_LEVELS)}
            title='Zoom in'
          >
            <ZoomIn className='w-5 h-5 text-white' />
          </button>
        </div>
        {/* Download */}
        <button className='p-1 rounded hover:bg-[#353942] text-white' onClick={handleDownload} title='Download PDF'>
          <Download className='w-5 h-5' />
        </button>
      </div>
      {/* PDF Area */}
      <div className='flex-1 flex items-center justify-center w-full py-6 px-0 bg-[#23272e] rounded-b-lg'>
        {error ? (
          <div className='text-red-500 text-center'>{error}</div>
        ) : loading ? (
          <div className='text-greyscale-6 text-center'>Loading PDF...</div>
        ) : null}
        <Document
          file={file}
          onLoadSuccess={onDocumentLoadSuccess}
          onLoadError={onDocumentLoadError}
          loading='' // handled above
          error='' // handled above
        >
          {!error && !loading && (
            <Page
              key={pageNumber}
              renderTextLayer={false}
              renderAnnotationLayer={false}
              pageNumber={pageNumber}
              width={500 * zoom}
            />
          )}
        </Document>
      </div>
    </div>
  )
}

export default PdfViewer
