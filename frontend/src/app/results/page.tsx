'use client';

import React, { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import SpaceBackground from '../../components/SpaceBackground';

interface DetectionResult {
  filename?: string;
  original_filename?: string;
  result?: {
    prediction?: string;
    verdict_yes_no?: string;
    confidence?: number;
    prob_fake?: number;
    prob_real?: number;
    threshold?: number;
    abstained?: boolean;
    model_type?: string;
    checkpoint_path?: string;
    num_faces?: number;
    description?: string;
    justification?: string;
    enhanced_agent?: {
      alert_level?: string;
      is_fake?: boolean;
      confidence?: number;
    };
  };
}

function formatDetectionOutput(results: DetectionResult[]): string {
  if (!results || results.length === 0) {
    return 'No results yet. Run an analysis first.';
  }

  return results
    .map((item, idx) => {
      const r = item.result || {};
      let output = `File: ${item.original_filename || item.filename || 'Unknown'}
Prediction: ${r.prediction || r.verdict_yes_no || 'Unknown'}
Confidence: ${((r.confidence || 0) * 100).toFixed(2)}%
Prob Fake: ${((r.prob_fake || 0) * 100).toFixed(2)}%
Prob Real: ${((r.prob_real || 0) * 100).toFixed(2)}%
Threshold Used: ${r.threshold !== undefined && r.threshold !== null ? r.threshold : 'N/A'}
Abstained: ${r.abstained ? 'Yes' : 'No'}
Model Type: ${r.model_type || 'N/A'}
Checkpoint: ${r.checkpoint_path || 'N/A'}
Faces Detected: ${r.num_faces || 0}`;

      if (r.description) output += `\nNotes: ${r.description}`;

      if (r.enhanced_agent) {
        output += `\nEnhanced Agent: ${r.enhanced_agent.alert_level || ''} (is_fake=${r.enhanced_agent.is_fake}, confidence=${((r.enhanced_agent.confidence || 0) * 100).toFixed(2)}%)`;
      }

      if (idx !== results.length - 1) output += '\n\n---\n';
      return output;
    })
    .join('');
}

function formatJustification(results: DetectionResult[]): string {
  if (!results || results.length === 0) {
    return 'No justification yet. Run an analysis first.';
  }

  return results
    .map((item, idx) => {
      const r = item.result || {};
      let output = `File: ${item.original_filename || item.filename || 'Unknown'}\n${r.justification || 'No justification available.'}`;
      if (idx !== results.length - 1) output += '\n\n---\n';
      return output;
    })
    .join('');
}

function useTypewriter(text: string, msPerChar = 4) {
  const [displayed, setDisplayed] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    if (!text) {
      setDisplayed('');
      setIsDone(true);
      return;
    }

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setDisplayed(text);
      setIsDone(true);
      return;
    }

    setIsTyping(true);
    setIsDone(false);
    setDisplayed('');
    let i = 0;
    const timer = setInterval(() => {
      if (i >= text.length) {
        clearInterval(timer);
        setIsTyping(false);
        setIsDone(true);
        setDisplayed(text);
        return;
      }
      i++;
      setDisplayed(text.slice(0, i));
    }, msPerChar);

    return () => clearInterval(timer);
  }, [text, msPerChar]);

  const skip = () => {
    setDisplayed(text);
    setIsTyping(false);
    setIsDone(true);
  };

  return { displayed, isTyping, isDone, skip };
}

export default function ResultsPage() {
  const [results, setResults] = useState<DetectionResult[]>([]);

  useEffect(() => {
    try {
      const stored = sessionStorage.getItem('detection_results');
      if (stored) {
        const parsed = JSON.parse(stored);
        // Support both { results: [...] } and direct array
        if (Array.isArray(parsed)) {
          setResults(parsed);
        } else if (parsed.results) {
          setResults(parsed.results);
        } else {
          // Single result object
          setResults([parsed]);
        }
      }
    } catch (e) {
      console.error('Failed to load results:', e);
    }
  }, []);

  const detectionText = formatDetectionOutput(results);
  const justificationText = formatJustification(results);

  const detection = useTypewriter(detectionText);
  const justification = useTypewriter(justificationText);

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
            <li><Link href="/">Home</Link></li>
            <li><Link href="/results" className="active">Results</Link></li>
          </ul>
        </div>
      </nav>

      {/* Results Content */}
      <div className="results-wrap">
        <h2 className="title">Results</h2>
        <div className="hint" style={{ marginTop: '10px' }}>
          Detection output (confidence, faces, probabilities) + a simple-English
          justification.
        </div>

        <h3 style={{ margin: '14px 0 8px 0' }}>Detection Output</h3>
        <div className="panel">
          <pre
            className={`result-body ${detection.isTyping ? 'typing' : ''}`}
            onClick={detection.skip}
            aria-live="polite"
          >
            {detection.displayed}
          </pre>
        </div>

        <h3 style={{ margin: '14px 0 8px 0' }}>Detailed Report</h3>
        <div className="panel">
          <pre
            className={`result-body ${justification.isTyping ? 'typing' : ''}`}
            onClick={justification.skip}
            aria-live="polite"
          >
            {justification.displayed}
          </pre>
        </div>

        <div style={{ marginTop: '20px', textAlign: 'center' }}>
          <Link href="/" className="btn-primary" style={{ textDecoration: 'none' }}>
            ← Analyze More Videos
          </Link>
        </div>
      </div>
    </>
  );
}
