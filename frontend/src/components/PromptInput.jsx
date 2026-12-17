import React, { useState } from 'react';
import './PromptInput.css';

const PromptInput = ({ onGenerate, loading }) => {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (prompt.trim() && !loading) {
      onGenerate(prompt);
    }
  };

  return (
    <div className="prompt-container">
      <form onSubmit={handleSubmit} className="prompt-form">
        <textarea
          className="prompt-input"
          placeholder="Describe your imagination... (e.g., 'A cyberpunk neon garden')"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          disabled={loading}
          rows="3"
        />
        <button 
          type="submit" 
          className={`generate-btn ${loading ? 'loading' : ''}`}
          disabled={loading || !prompt.trim()}
        >
          {loading ? (
            <span className="btn-content">
              <span className="mini-loader"></span>
              Generating...
            </span>
          ) : (
            <span className="btn-content">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="sparkle-icon">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.27 5.82 22 7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              <span>Generate Art</span>
            </span>
          )}
        </button>
      </form>
    </div>
  );
};

export default PromptInput;