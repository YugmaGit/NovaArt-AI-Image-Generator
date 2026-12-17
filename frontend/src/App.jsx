import React, { useState } from 'react';
import PromptInput from './components/PromptInput';
import ImageDisplay from './components/ImageDisplay';
import Loader from './components/Loader';
import { generateImage } from './services/api';
import './App.css';

function App() {
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleGenerate = async (prompt) => {
    if (!prompt.trim()) return;
    
    setLoading(true);
    setError(null);
    setImage(null);
    
    try {
      const data = await generateImage(prompt);
      setImage(data.image); // data is already { image: "..." } from api.js
    } catch (err) {
      console.error(err);
      setError(err.message || 'Something went wrong while generating the image.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="app-title">
          <span className="gradient-text">Nova</span>Art
        </h1>
        <p className="app-subtitle">Transform your words into breathtaking visual masterpieces</p>
      </header>

      <main className="app-content">
        <PromptInput onGenerate={handleGenerate} loading={loading} />
        
        {error && (
          <div className="error-message">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <span>{error}</span>
          </div>
        )}

        {loading ? (
          <Loader />
        ) : (
          <ImageDisplay image={image} loading={loading} />
        )}
      </main>

      <footer className="app-footer">
        <p>Powered by Advanced AI & Hugging Face</p>
      </footer>
    </div>
  );
}

export default App;