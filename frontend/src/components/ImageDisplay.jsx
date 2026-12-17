import React from 'react';
import './ImageDisplay.css';

const ImageDisplay = ({ image, loading }) => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = image;
    link.download = `generated-image-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!image && !loading) {
    return (
      <div className="image-display empty">
        <div className="placeholder-icon">🎨</div>
        <p>No image generated yet. Enter a prompt to start!</p>
      </div>
    );
  }

  return (
    <div className={`image-display ${image ? 'has-image' : ''}`}>
      {image && (
        <div className="image-wrapper">
          <img src={image} alt="Generated" className="generated-image" />
          <div className="image-actions">
            <button className="download-btn" onClick={handleDownload} title="Download Image">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              <span>Download</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageDisplay;