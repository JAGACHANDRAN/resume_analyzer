import React from 'react';
import { Sparkles, FileSearch, RefreshCw, Sun, Moon, Download, CheckCircle2 } from 'lucide-react';
import { SAMPLE_PROFILES } from '../data/sampleData';

export default function Navbar({ onSelectSample, onReset, isDarkMode, setIsDarkMode, onExport, hasResults }) {
  return (
    <header className="navbar">
      <div className="nav-container">
        {/* Brand Logo */}
        <div className="nav-brand" onClick={onReset}>
          <div className="brand-icon">
            <Sparkles className="sparkle-icon" />
          </div>
          <div className="brand-text">
            <span className="brand-name">ResuMatch<span className="brand-highlight">AI</span></span>
            <span className="brand-tagline">ATS Resume & Skill Analyzer</span>
          </div>
        </div>

        {/* Quick Demo Sample Selector */}
        <div className="nav-samples">
          <span className="sample-label">
            <FileSearch size={14} /> Quick Demo Roles:
          </span>
          <div className="sample-pills">
            {SAMPLE_PROFILES.slice(0, 3).map(profile => (
              <button
                key={profile.id}
                onClick={() => onSelectSample(profile)}
                className="sample-pill-btn"
                title={`Load sample ${profile.title}`}
              >
                {profile.title.replace('Senior ', '')}
              </button>
            ))}
          </div>
        </div>

        {/* Right Action Controls */}
        <div className="nav-actions">
          {hasResults && (
            <button className="btn btn-secondary btn-sm" onClick={onExport}>
              <Download size={15} /> Export Audit
            </button>
          )}

          {hasResults && (
            <button className="btn btn-ghost btn-sm" onClick={onReset} title="Analyze new resume">
              <RefreshCw size={15} /> New Scan
            </button>
          )}

          <button
            className="theme-toggle-btn"
            onClick={() => setIsDarkMode(!isDarkMode)}
            title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </div>
    </header>
  );
}
