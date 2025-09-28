import React, { useCallback, useState } from 'react';
import { Download, Check, AlertCircle } from 'lucide-react';

const DownloadButton = ({ canvasRef }) => {
  const [downloadState, setDownloadState] = useState('idle'); // idle, downloading, success, error

  const handleDownload = useCallback(() => {
    if (!canvasRef.current) {
      setDownloadState('error');
      setTimeout(() => setDownloadState('idle'), 2000);
      return;
    }

    try {
      setDownloadState('downloading');
      
      const canvas = canvasRef.current;
      
      // Create download link
      canvas.toBlob((blob) => {
        if (!blob) {
          setDownloadState('error');
          setTimeout(() => setDownloadState('idle'), 2000);
          return;
        }

        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `pixelpolish-${Date.now()}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        
        setDownloadState('success');
        setTimeout(() => setDownloadState('idle'), 2000);
      }, 'image/png', 0.95);
      
    } catch (error) {
      console.error('Download error:', error);
      setDownloadState('error');
      setTimeout(() => setDownloadState('idle'), 2000);
    }
  }, [canvasRef]);

  const getButtonContent = () => {
    switch (downloadState) {
      case 'downloading':
        return (
          <>
            <div className="animate-spin">
              <Download size={16} />
            </div>
            Downloading...
          </>
        );
      case 'success':
        return (
          <>
            <Check size={16} />
            Downloaded!
          </>
        );
      case 'error':
        return (
          <>
            <AlertCircle size={16} />
            Try Again
          </>
        );
      default:
        return (
          <>
            <Download size={16} />
            Download PNG
          </>
        );
    }
  };

  const getButtonStyles = () => {
    switch (downloadState) {
      case 'success':
        return 'bg-accent text-white border-accent';
      case 'error':
        return 'bg-red-500 text-white border-red-500';
      default:
        return 'bg-primary text-white border-primary hover:bg-primary/90';
    }
  };

  return (
    <div className="space-y-3">
      <button
        onClick={handleDownload}
        disabled={downloadState === 'downloading'}
        className={`
          w-full flex items-center justify-center gap-2 px-4 py-3 rounded-md border font-medium
          transition-all duration-base ease-smooth
          ${getButtonStyles()}
          ${downloadState === 'downloading' ? 'cursor-not-allowed opacity-70' : 'cursor-pointer'}
        `}
      >
        {getButtonContent()}
      </button>
      
      <div className="text-sm text-textSecondary space-y-1">
        <p>• High-quality PNG format</p>
        <p>• Original image dimensions preserved</p>
        <p>• All applied filters included</p>
      </div>
    </div>
  );
};

export default DownloadButton;