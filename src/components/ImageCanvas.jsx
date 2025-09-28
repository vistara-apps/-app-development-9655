import { useState, useEffect } from 'react'

const ImageCanvas = ({ imageUrl, filter, isProcessing }) => {
  const [imageLoaded, setImageLoaded] = useState(false)

  useEffect(() => {
    setImageLoaded(false)
  }, [imageUrl])

  const handleImageLoad = () => {
    setImageLoaded(true)
  }

  return (
    <div className="space-y-4">
      <h3 className="text-2xl font-semibold text-textPrimary">
        Preview
      </h3>
      
      <div className="relative bg-border/20 rounded-md overflow-hidden min-h-[300px] flex items-center justify-center">
        {!imageLoaded && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}
        
        <img
          src={imageUrl}
          alt="Preview"
          onLoad={handleImageLoad}
          className={`
            max-w-full max-h-[500px] w-auto h-auto object-contain
            transition-all duration-200 ease-in-out
            ${imageLoaded ? 'opacity-100' : 'opacity-0'}
            ${isProcessing ? 'opacity-50' : ''}
          `}
          style={{ filter }}
        />
        
        {isProcessing && (
          <div className="absolute inset-0 flex items-center justify-center bg-surface/50">
            <div className="bg-surface rounded-lg shadow-lg p-4 flex items-center space-x-3">
              <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
              <span className="text-sm font-medium text-textPrimary">
                Applying filter...
              </span>
            </div>
          </div>
        )}
      </div>
      
      {filter && (
        <div className="text-sm text-textSecondary">
          <strong>Applied filters:</strong> {filter}
        </div>
      )}
    </div>
  )
}

export default ImageCanvas