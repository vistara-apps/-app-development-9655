import React, { useEffect, useRef, forwardRef, useImperativeHandle } from 'react';
import { Loader2 } from 'lucide-react';

const ImageCanvas = forwardRef(({ originalImage, appliedFilters, isProcessing }, ref) => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);

  useImperativeHandle(ref, () => canvasRef.current);

  // Image processing functions
  const applyGrayscale = (imageData) => {
    const data = imageData.data;
    for (let i = 0; i < data.length; i += 4) {
      const gray = Math.round(0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]);
      data[i] = gray;
      data[i + 1] = gray;
      data[i + 2] = gray;
    }
    return imageData;
  };

  const applySepia = (imageData) => {
    const data = imageData.data;
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      
      data[i] = Math.min(255, Math.round(0.393 * r + 0.769 * g + 0.189 * b));
      data[i + 1] = Math.min(255, Math.round(0.349 * r + 0.686 * g + 0.168 * b));
      data[i + 2] = Math.min(255, Math.round(0.272 * r + 0.534 * g + 0.131 * b));
    }
    return imageData;
  };

  const applyInvert = (imageData) => {
    const data = imageData.data;
    for (let i = 0; i < data.length; i += 4) {
      data[i] = 255 - data[i];
      data[i + 1] = 255 - data[i + 1];
      data[i + 2] = 255 - data[i + 2];
    }
    return imageData;
  };

  useEffect(() => {
    if (!originalImage || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const container = containerRef.current;
    
    // Calculate display size to fit container while maintaining aspect ratio
    const containerWidth = container.clientWidth - 32; // Account for padding
    const maxWidth = Math.min(containerWidth, 800);
    const maxHeight = 600;
    
    const imageAspectRatio = originalImage.width / originalImage.height;
    let displayWidth = Math.min(maxWidth, originalImage.width);
    let displayHeight = displayWidth / imageAspectRatio;
    
    if (displayHeight > maxHeight) {
      displayHeight = maxHeight;
      displayWidth = displayHeight * imageAspectRatio;
    }

    // Set canvas size
    canvas.width = displayWidth;
    canvas.height = displayHeight;
    
    // Clear canvas
    ctx.clearRect(0, 0, displayWidth, displayHeight);
    
    // Draw original image
    ctx.drawImage(originalImage, 0, 0, displayWidth, displayHeight);
    
    // Apply filters in sequence
    if (appliedFilters.length > 0) {
      const imageData = ctx.getImageData(0, 0, displayWidth, displayHeight);
      let processedData = imageData;
      
      appliedFilters.forEach(filter => {
        switch (filter) {
          case 'grayscale':
            processedData = applyGrayscale(processedData);
            break;
          case 'sepia':
            processedData = applySepia(processedData);
            break;
          case 'invert':
            processedData = applyInvert(processedData);
            break;
        }
      });
      
      ctx.putImageData(processedData, 0, 0);
    }
  }, [originalImage, appliedFilters]);

  if (!originalImage) {
    return (
      <div ref={containerRef} className="flex items-center justify-center h-64 bg-bg rounded-lg border border-border">
        <div className="text-center">
          <div className="w-12 h-12 bg-border rounded-lg mx-auto mb-3 flex items-center justify-center">
            <svg className="w-6 h-6 text-textSecondary" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
            </svg>
          </div>
          <p className="text-textSecondary text-base leading-7">
            Upload an image or try the example to get started
          </p>
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative">
      {isProcessing && (
        <div className="absolute inset-0 bg-white/80 flex items-center justify-center z-10 rounded-lg">
          <div className="flex items-center gap-2 text-textPrimary">
            <Loader2 className="animate-spin" size={20} />
            <span className="text-base font-medium">Processing...</span>
          </div>
        </div>
      )}
      
      <div className="flex justify-center p-4 bg-bg rounded-lg border border-border">
        <canvas
          ref={canvasRef}
          className="max-w-full h-auto shadow-sm filter-transition"
          style={{ imageRendering: 'auto' }}
        />
      </div>
      
      {appliedFilters.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          <span className="text-sm text-textSecondary">Applied filters:</span>
          {appliedFilters.map((filter, index) => (
            <span
              key={index}
              className="inline-flex items-center px-2 py-1 bg-primary/10 text-primary text-sm rounded-sm font-medium"
            >
              {filter}
            </span>
          ))}
        </div>
      )}
    </div>
  );
});

ImageCanvas.displayName = 'ImageCanvas';

export default ImageCanvas;