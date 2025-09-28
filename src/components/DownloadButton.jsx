import { useState } from 'react'
import { Download, Check } from 'lucide-react'

const DownloadButton = ({ originalImage, appliedFilters, filters, disabled }) => {
  const [isDownloading, setIsDownloading] = useState(false)
  const [downloadComplete, setDownloadComplete] = useState(false)

  const applyFiltersToCanvas = (canvas, ctx, img, filterList) => {
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    
    // Set canvas size to match image
    canvas.width = img.naturalWidth
    canvas.height = img.naturalHeight
    
    // Apply filters sequentially
    ctx.save()
    
    if (filterList.includes('grayscale')) {
      // Apply grayscale
      ctx.filter = 'grayscale(100%)'
      ctx.drawImage(img, 0, 0)
      
      // Get the grayscale image data and redraw
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
      ctx.filter = 'none'
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.putImageData(imageData, 0, 0)
    } else {
      ctx.drawImage(img, 0, 0)
    }
    
    if (filterList.includes('sepia')) {
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
      const data = imageData.data
      
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i]
        const g = data[i + 1]
        const b = data[i + 2]
        
        data[i] = Math.min(255, (r * 0.393) + (g * 0.769) + (b * 0.189))
        data[i + 1] = Math.min(255, (r * 0.349) + (g * 0.686) + (b * 0.168))
        data[i + 2] = Math.min(255, (r * 0.272) + (g * 0.534) + (b * 0.131))
      }
      
      ctx.putImageData(imageData, 0, 0)
    }
    
    if (filterList.includes('invert')) {
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
      const data = imageData.data
      
      for (let i = 0; i < data.length; i += 4) {
        data[i] = 255 - data[i]         // Red
        data[i + 1] = 255 - data[i + 1] // Green
        data[i + 2] = 255 - data[i + 2] // Blue
      }
      
      ctx.putImageData(imageData, 0, 0)
    }
    
    ctx.restore()
  }

  const handleDownload = async () => {
    if (!originalImage || isDownloading) return
    
    setIsDownloading(true)
    
    try {
      // Create a new image element
      const img = new Image()
      img.crossOrigin = 'anonymous'
      
      await new Promise((resolve, reject) => {
        img.onload = resolve
        img.onerror = reject
        img.src = originalImage
      })
      
      // Create canvas for processing
      const canvas = document.createElement('canvas')
      const ctx = canvas.getContext('2d')
      
      // Apply filters
      applyFiltersToCanvas(canvas, ctx, img, appliedFilters)
      
      // Convert to blob and download
      canvas.toBlob((blob) => {
        const url = URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.href = url
        link.download = `pixelpolish-${Date.now()}.png`
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        URL.revokeObjectURL(url)
        
        setIsDownloading(false)
        setDownloadComplete(true)
        
        // Reset download complete state after 2 seconds
        setTimeout(() => setDownloadComplete(false), 2000)
      }, 'image/png')
      
    } catch (error) {
      console.error('Download failed:', error)
      setIsDownloading(false)
    }
  }

  const hasFilters = appliedFilters.length > 0
  const buttonText = downloadComplete 
    ? 'Downloaded!' 
    : isDownloading 
      ? 'Processing...' 
      : hasFilters 
        ? `Download with ${appliedFilters.length} filter${appliedFilters.length > 1 ? 's' : ''}`
        : 'Download Original'

  return (
    <div className="space-y-4">
      <h4 className="text-lg font-semibold text-textPrimary">
        Download Your Image
      </h4>
      
      <button
        onClick={handleDownload}
        disabled={disabled || isDownloading}
        className={`
          w-full p-4 rounded-md font-medium transition-all duration-200 ease-in-out
          flex items-center justify-center space-x-3
          ${downloadComplete
            ? 'bg-accent text-white'
            : isDownloading
              ? 'bg-textSecondary/20 text-textSecondary cursor-not-allowed'
              : hasFilters
                ? 'bg-primary text-white hover:bg-primary/90 hover:scale-[1.02]'
                : 'bg-textSecondary text-white hover:bg-textSecondary/90 hover:scale-[1.02]'
          }
          ${disabled && !downloadComplete ? 'opacity-50 cursor-not-allowed' : ''}
          focus:outline-none focus:ring-2 focus:ring-primary/20
        `}
      >
        {isDownloading ? (
          <>
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            <span>{buttonText}</span>
          </>
        ) : downloadComplete ? (
          <>
            <Check className="w-5 h-5" />
            <span>{buttonText}</span>
          </>
        ) : (
          <>
            <Download className="w-5 h-5" />
            <span>{buttonText}</span>
          </>
        )}
      </button>
      
      <div className="text-sm text-textSecondary space-y-1">
        <p>• Downloads as PNG format for best quality</p>
        <p>• Original resolution preserved</p>
        {hasFilters && (
          <p>• Current filters: {appliedFilters.map(id => filters.find(f => f.id === id)?.name).join(', ')}</p>
        )}
      </div>
    </div>
  )
}

export default DownloadButton