import React, { useState, useRef, useCallback } from 'react';
import { Upload, Download, RotateCcw, Image as ImageIcon } from 'lucide-react';
import ImageUploader from './components/ImageUploader';
import ImageCanvas from './components/ImageCanvas';
import FilterControls from './components/FilterControls';
import DownloadButton from './components/DownloadButton';

const EXAMPLE_IMAGE_URL = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjZjNmNGY2Ii8+CjxyZWN0IHg9IjUwIiB5PSI1MCIgd2lkdGg9IjMwMCIgaGVpZ2h0PSIyMDAiIGZpbGw9IiNlNWU3ZWIiLz4KPGNpcmNsZSBjeD0iMTAwIiBjeT0iMTIwIiByPSIzMCIgZmlsbD0iI2ZlYzg0MyIvPgo8cG9seWdvbiBwb2ludHM9IjE1MCwxODAgMjAwLDE0MCAyNTAsMTYwIDMwMCwxMjAgMzUwLDE1MCAzNTAsMjUwIDE1MCwyNTAiIGZpbGw9IiM2YmNmN2YiLz4KPHRleHQgeD0iMjAwIiB5PSIyODAiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzM3NDE1MSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+U2FtcGxlIEltYWdlPC90ZXh0Pgo8L3N2Zz4K';

function App() {
  const [originalImage, setOriginalImage] = useState(null);
  const [appliedFilters, setAppliedFilters] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const canvasRef = useRef(null);

  const loadExampleImage = useCallback(() => {
    const img = new Image();
    img.onload = () => {
      setOriginalImage(img);
      setAppliedFilters([]);
    };
    img.src = EXAMPLE_IMAGE_URL;
  }, []);

  const handleImageUpload = useCallback((file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        setOriginalImage(img);
        setAppliedFilters([]);
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }, []);

  const handleFilterApply = useCallback((filterType) => {
    if (!originalImage) return;
    
    setIsProcessing(true);
    
    // Use setTimeout to allow UI to update
    setTimeout(() => {
      setAppliedFilters(prev => {
        const newFilters = [...prev, filterType];
        setIsProcessing(false);
        return newFilters;
      });
    }, 100);
  }, [originalImage]);

  const handleReset = useCallback(() => {
    setAppliedFilters([]);
  }, []);

  const hasImage = originalImage !== null;

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface border-b border-border shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-4xl font-bold text-textPrimary">PixelPolish</h1>
              <p className="text-base text-textSecondary mt-1 leading-7">
                Effortless Image Filters for Instant Impact
              </p>
            </div>
            <div className="flex items-center gap-md">
              <button
                onClick={loadExampleImage}
                className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors duration-base ease-smooth font-medium"
              >
                <ImageIcon size={16} />
                Try Example
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg">
          {/* Left Column - Upload & Controls */}
          <div className="lg:col-span-4 space-y-lg">
            {/* Image Upload */}
            <div className="bg-surface rounded-lg border border-border shadow-card p-6">
              <h2 className="text-2xl font-semibold text-textPrimary mb-4">Upload Image</h2>
              <ImageUploader onImageUpload={handleImageUpload} />
            </div>

            {/* Filter Controls */}
            {hasImage && (
              <div className="bg-surface rounded-lg border border-border shadow-card p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-semibold text-textPrimary">Filters</h2>
                  {appliedFilters.length > 0 && (
                    <button
                      onClick={handleReset}
                      className="flex items-center gap-2 px-3 py-1 text-sm text-textSecondary hover:text-textPrimary transition-colors duration-fast"
                    >
                      <RotateCcw size={14} />
                      Reset
                    </button>
                  )}
                </div>
                <FilterControls
                  onFilterApply={handleFilterApply}
                  appliedFilters={appliedFilters}
                  isProcessing={isProcessing}
                />
              </div>
            )}

            {/* Download */}
            {hasImage && (
              <div className="bg-surface rounded-lg border border-border shadow-card p-6">
                <h2 className="text-2xl font-semibold text-textPrimary mb-4">Download</h2>
                <DownloadButton canvasRef={canvasRef} />
              </div>
            )}
          </div>

          {/* Right Column - Image Display */}
          <div className="lg:col-span-8">
            <div className="bg-surface rounded-lg border border-border shadow-card p-6">
              <h2 className="text-2xl font-semibold text-textPrimary mb-4">Preview</h2>
              <ImageCanvas
                ref={canvasRef}
                originalImage={originalImage}
                appliedFilters={appliedFilters}
                isProcessing={isProcessing}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;