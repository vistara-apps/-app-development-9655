import { useState } from 'react'
import AppShell from './components/AppShell'
import ImageUploader from './components/ImageUploader'
import ImageCanvas from './components/ImageCanvas'
import FilterButton from './components/FilterButton'
import DownloadButton from './components/DownloadButton'

// Default example image - a simple gradient
const createExampleImage = () => {
  const canvas = document.createElement('canvas')
  canvas.width = 400
  canvas.height = 300
  const ctx = canvas.getContext('2d')
  
  // Create a beautiful gradient
  const gradient = ctx.createLinearGradient(0, 0, 400, 300)
  gradient.addColorStop(0, '#667eea')
  gradient.addColorStop(0.5, '#764ba2')
  gradient.addColorStop(1, '#f093fb')
  
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, 400, 300)
  
  // Add some text
  ctx.fillStyle = 'white'
  ctx.font = 'bold 32px Arial'
  ctx.textAlign = 'center'
  ctx.fillText('Sample Image', 200, 150)
  ctx.font = '16px Arial'
  ctx.fillText('Try the filters below!', 200, 180)
  
  return canvas.toDataURL('image/png')
}

function App() {
  const [originalImage, setOriginalImage] = useState(createExampleImage())
  const [appliedFilters, setAppliedFilters] = useState([])
  const [isProcessing, setIsProcessing] = useState(false)

  const filters = [
    { id: 'grayscale', name: 'Grayscale', cssFilter: 'grayscale(100%)' },
    { id: 'sepia', name: 'Sepia', cssFilter: 'sepia(100%)' },
    { id: 'invert', name: 'Invert', cssFilter: 'invert(100%)' }
  ]

  const handleImageUpload = (imageDataUrl) => {
    setOriginalImage(imageDataUrl)
    setAppliedFilters([])
  }

  const handleFilterClick = (filterId) => {
    setIsProcessing(true)
    
    // Simulate processing time for better UX
    setTimeout(() => {
      if (appliedFilters.includes(filterId)) {
        setAppliedFilters(appliedFilters.filter(id => id !== filterId))
      } else {
        setAppliedFilters([...appliedFilters, filterId])
      }
      setIsProcessing(false)
    }, 100)
  }

  const getCombinedFilter = () => {
    const filterStrings = appliedFilters.map(filterId => {
      const filter = filters.find(f => f.id === filterId)
      return filter?.cssFilter
    }).filter(Boolean)
    
    return filterStrings.join(' ')
  }

  return (
    <AppShell>
      <div className="w-full max-w-4xl mx-auto px-4 py-lg">
        {/* Header */}
        <div className="text-center mb-xl">
          <h1 className="text-4xl font-bold text-textPrimary mb-4">
            PixelPolish
          </h1>
          <p className="text-base text-textSecondary leading-7">
            Effortless Image Filters for Instant Impact
          </p>
        </div>

        {/* Image Upload Section */}
        <div className="mb-xl">
          <ImageUploader onImageUpload={handleImageUpload} />
        </div>

        {/* Image Display and Filters */}
        {originalImage && (
          <div className="space-y-lg">
            {/* Image Canvas */}
            <div className="bg-surface rounded-lg shadow-card p-lg">
              <ImageCanvas 
                imageUrl={originalImage}
                filter={getCombinedFilter()}
                isProcessing={isProcessing}
              />
            </div>

            {/* Filter Controls */}
            <div className="bg-surface rounded-lg shadow-card p-lg">
              <h3 className="text-2xl font-semibold text-textPrimary mb-md">
                Apply Filters
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-lg">
                {filters.map((filter) => (
                  <FilterButton
                    key={filter.id}
                    filter={filter}
                    isActive={appliedFilters.includes(filter.id)}
                    onClick={() => handleFilterClick(filter.id)}
                    disabled={isProcessing}
                  />
                ))}
              </div>

              {/* Download Section */}
              <div className="border-t border-border pt-lg">
                <DownloadButton
                  originalImage={originalImage}
                  appliedFilters={appliedFilters}
                  filters={filters}
                  disabled={isProcessing}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  )
}

export default App