'use client';

import React, { useState, useRef, useCallback } from 'react';
import Link from 'next/link';
import SpaceBackground from '../components/SpaceBackground';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function HomePage() {
  const [files, setFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);
  const [dragover, setDragover] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFiles = useCallback((selectedFiles: FileList | null) => {
    if (selectedFiles) {
      setFiles(Array.from(selectedFiles));
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragover(false);
    handleFiles(e.dataTransfer.files);
  }, [handleFiles]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (files.length === 0) return;

    setLoading(true);
    try {
      const formData = new FormData();
      files.forEach((file) => formData.append('files', file));

      const response = await fetch(`${API_URL}/api/detect`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) throw new Error('Detection failed');
      const data = await response.json();

      // Store results and navigate
      sessionStorage.setItem('detection_results', JSON.stringify(data));
      window.location.href = '/results';
    } catch (err) {
      console.error('Detection error:', err);
      alert('Detection failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SpaceBackground />

      {/* Navigation */}
      <nav className="navbar">
        <div className="navbar-container">
          <Link href="/" className="navbar-brand">
            🔍 DeepfakeGuard
          </Link>
          <ul className="navbar-menu">
            <li><Link href="/" className="active">Home</Link></li>
            <li><Link href="/results">Results</Link></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="hero">
        <div className="hero-content">
          <h1>Deepfake Detection</h1>
          <p>
            Advanced AI-powered detection system to identify synthetic and
            manipulated video content with high accuracy
          </p>
          <div className="scroll-indicator">
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 5v7m0 0v7m0-7L7 9m5 5l5-5" />
            </svg>
          </div>
        </div>
      </div>

      {/* Information Section */}
      <div className="info-section">
        <div className="info-container">
          {/* About Deepfakes */}
          <h2 className="section-title">Understanding Deepfakes</h2>
          <div className="about-content">
            <p>
              <strong>Deepfakes</strong> are synthetic media created using
              artificial intelligence and deep learning techniques to manipulate
              or generate realistic videos and images of people. They leverage
              advanced neural networks, particularly autoencoders and generative
              adversarial networks (GANs), to seamlessly blend facial features,
              expressions, and voices, making it nearly impossible to distinguish
              synthetic content from authentic footage. While deepfake technology
              has legitimate applications in entertainment, education, and
              creative industries, it poses significant risks including identity
              theft, defamation, misinformation, and fraud.
            </p>
          </div>

          {/* Detection Challenges */}
          <h2 className="section-title">Detection Challenges</h2>
          <div className="features-grid">
            <div className="feature-box">
              <div className="feature-icon">🎬</div>
              <h3>Video Quality</h3>
              <p>
                High-resolution deepfakes become harder to detect as compression
                artifacts diminish and quality improves.
              </p>
            </div>
            <div className="feature-box">
              <div className="feature-icon">🧠</div>
              <h3>AI Evolution</h3>
              <p>
                Detection methods must continuously adapt as generative AI
                models become increasingly sophisticated.
              </p>
            </div>
            <div className="feature-box">
              <div className="feature-icon">⚡</div>
              <h3>Speed vs Accuracy</h3>
              <p>
                Balancing real-time detection speed with high accuracy remains a
                fundamental technical challenge.
              </p>
            </div>
            <div className="feature-box">
              <div className="feature-icon">📊</div>
              <h3>Diverse Artifacts</h3>
              <p>
                Different deepfake creation methods leave unique, subtle
                artifacts that require specialized detection.
              </p>
            </div>
          </div>

          {/* Visual Examples */}
          <h2 className="section-title">
            Visual Examples of Deepfake Characteristics
          </h2>
          <div className="images-grid">
            <div className="image-card">
              <div className="image-placeholder">
                Digital Face Reconstruction (AI-Generated)
              </div>
              <div className="image-caption">
                Synthetic facial features with numerical overlays representing
                AI processing
              </div>
            </div>
            <div className="image-card">
              <div className="image-placeholder">Neural Network Analysis</div>
              <div className="image-caption">
                Digital visualization showing how neural networks analyze and
                manipulate facial data
              </div>
            </div>
            <div className="image-card">
              <div className="image-placeholder">
                Biometric Artifacts Detection
              </div>
              <div className="image-caption">
                Enhanced visualization of detection artifacts in synthesized
                facial features
              </div>
            </div>
            <div className="image-card">
              <div className="image-placeholder">
                AI-Generated Synthesis Process
              </div>
              <div className="image-caption">
                Conceptual representation of the deepfake creation and synthesis
                pipeline
              </div>
            </div>
          </div>

          {/* Our Solution */}
          <h2 className="section-title">Our Solution</h2>
          <div className="about-content">
            <p>
              <strong>DeepfakeGuard</strong> utilizes state-of-the-art deep
              learning models combined with advanced detection algorithms to
              identify synthetic and manipulated video content. Our system
              analyzes multiple aspects of video data including facial
              biometrics, temporal consistency, and frequency-domain artifacts.
              By leveraging ensemble methods and attention mechanisms,
              DeepfakeGuard achieves high detection accuracy while maintaining
              computational efficiency.
            </p>
          </div>

          {/* Key Detection Methods */}
          <h2 className="section-title">Key Detection Methods</h2>
          <div className="features-grid">
            <div className="feature-box">
              <div className="feature-icon">👁️</div>
              <h3>Facial Analysis</h3>
              <p>
                Examines facial landmarks, eye movements, and biometric patterns
                for inconsistencies.
              </p>
            </div>
            <div className="feature-box">
              <div className="feature-icon">📐</div>
              <h3>Frequency Analysis</h3>
              <p>
                Uses spectral analysis to detect compression and synthesis
                artifacts invisible to human eyes.
              </p>
            </div>
            <div className="feature-box">
              <div className="feature-icon">🔄</div>
              <h3>Temporal Coherence</h3>
              <p>
                Analyzes frame sequences to identify unnatural transitions and
                temporal inconsistencies.
              </p>
            </div>
            <div className="feature-box">
              <div className="feature-icon">🤖</div>
              <h3>Ensemble Learning</h3>
              <p>
                Combines multiple detection models for improved accuracy and
                robustness against new techniques.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Detection Form Section */}
      <div className="detection-section">
        <div className="detection-container">
          <h2>Analyze Your Videos</h2>
          <p>
            Upload one or more video files to detect deepfakes and synthetic
            content
          </p>

          <form onSubmit={handleSubmit}>
            {/* Upload Area */}
            <div
              className={`upload-area ${dragover ? 'dragover' : ''}`}
              onClick={() => fileInputRef.current?.click()}
              onDragOver={(e) => { e.preventDefault(); setDragover(true); }}
              onDragLeave={() => setDragover(false)}
              onDrop={handleDrop}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="video/*"
                multiple
                style={{ display: 'none' }}
                onChange={(e) => handleFiles(e.target.files)}
              />
              <div className="upload-icon">📁</div>
              <h3>Click to upload or drag &amp; drop</h3>
              <p>Select video files for analysis</p>
            </div>

            {/* Selected Files */}
            {files.length > 0 && (
              <div style={{ marginBottom: '20px' }}>
                {files.map((file, i) => (
                  <div key={i} className="file-selected">
                    <span className="file-icon">🎥</span>
                    <div>
                      <div className="file-name">{file.name}</div>
                      <div className="file-size">
                        {(file.size / (1024 * 1024)).toFixed(2)} MB
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Progress Bar */}
            {loading && (
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: '80%' }}
                />
              </div>
            )}

            <div className="button-group">
              <button
                type="submit"
                className="btn-primary"
                disabled={files.length === 0 || loading}
              >
                {loading ? (
                  <>
                    <span className="spinner" /> Analyzing...
                  </>
                ) : (
                  '🔍 Analyze Videos'
                )}
              </button>
              <Link href="/results" className="btn-secondary">
                📊 View Results
              </Link>
            </div>

            <div className="hint">
              ✓ Supports MP4, AVI, MOV, MKV and other common video formats
              <br />
              ✓ Process multiple videos at once
              <br />✓ Results appear on a separate results page
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
