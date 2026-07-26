import React, { useState } from 'react';
import { Upload, FileText, Briefcase, Sparkles, CheckCircle2, AlertCircle, Trash2, ArrowRight } from 'lucide-react';
import { parseResumeFile } from '../utils/resumeParser';
import { SAMPLE_PROFILES } from '../data/sampleData';

export default function InputSection({
  resumeText,
  setResumeText,
  jobDescription,
  setJobDescription,
  onAnalyze,
  onSelectSample,
  isAnalyzing
}) {
  const [activeTab, setActiveTab] = useState('upload'); // 'upload' | 'paste'
  const [uploadedFileName, setUploadedFileName] = useState('');
  const [isParsingFile, setIsParsingFile] = useState(false);
  const [parseError, setParseError] = useState('');

  // Handle Drag & Drop File Upload
  const handleFileUpload = async (file) => {
    if (!file) return;
    setParseError('');
    setIsParsingFile(true);
    try {
      const extractedText = await parseResumeFile(file);
      if (!extractedText || extractedText.length < 50) {
        throw new Error('Could not extract meaningful text from this file. Please try pasting raw text instead.');
      }
      setResumeText(extractedText);
      setUploadedFileName(file.name);
      setActiveTab('paste'); // show parsed text
    } catch (err) {
      setParseError(err.message || 'Error parsing file.');
    } finally {
      setIsParsingFile(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const handleClearResume = () => {
    setResumeText('');
    setUploadedFileName('');
    setParseError('');
  };

  const resumeWordCount = resumeText.trim() ? resumeText.trim().split(/\s+/).length : 0;
  const jdWordCount = jobDescription.trim() ? jobDescription.trim().split(/\s+/).length : 0;

  return (
    <section className="input-section card">
      {/* Header Banner */}
      <div className="section-header-banner">
        <div className="banner-title">
          <Sparkles className="banner-icon" />
          <div>
            <h2>Upload Resume & Job Description</h2>
            <p>Get instant ATS score, missing skills breakdown, match percentage & AI enhancement tips.</p>
          </div>
        </div>

        {/* Preset Sample Selector Pills */}
        <div className="sample-presets-container">
          <span className="presets-label">Load Preset Roles:</span>
          <div className="presets-grid">
            {SAMPLE_PROFILES.map(sample => (
              <button
                key={sample.id}
                type="button"
                onClick={() => {
                  onSelectSample(sample);
                  setUploadedFileName(`Sample_${sample.title.replace(/\s+/g, '_')}.txt`);
                }}
                className="preset-btn"
              >
                {sample.title}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="dual-input-grid">
        {/* RESUME INPUT COLUMN */}
        <div className="input-column">
          <div className="input-header">
            <div className="input-title">
              <FileText className="icon-blue" size={18} />
              <h3>1. Resume / CV</h3>
            </div>
            {resumeWordCount > 0 && (
              <span className="word-count-badge">
                {resumeWordCount} words
              </span>
            )}
          </div>

          {/* Toggle between Upload & Raw Text */}
          <div className="input-mode-tabs">
            <button
              className={`mode-tab ${activeTab === 'upload' ? 'active' : ''}`}
              onClick={() => setActiveTab('upload')}
            >
              <Upload size={14} /> Upload File (PDF, DOCX, TXT)
            </button>
            <button
              className={`mode-tab ${activeTab === 'paste' ? 'active' : ''}`}
              onClick={() => setActiveTab('paste')}
            >
              <FileText size={14} /> Paste Text
            </button>
          </div>

          {/* Upload Dropzone */}
          {activeTab === 'upload' && (
            <div
              className="file-dropzone"
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop}
            >
              <input
                type="file"
                id="resume-file-input"
                accept=".pdf,.docx,.txt"
                onChange={(e) => e.target.files[0] && handleFileUpload(e.target.files[0])}
                className="file-input-hidden"
              />
              <label htmlFor="resume-file-input" className="dropzone-label">
                <div className="dropzone-icon-wrap">
                  <Upload className="dropzone-icon" size={32} />
                </div>
                <div className="dropzone-text">
                  <span className="drop-main">Click to upload or drag & drop</span>
                  <span className="drop-sub">PDF, DOCX, or TXT (Max 10MB)</span>
                </div>
              </label>

              {isParsingFile && (
                <div className="file-parsing-spinner">
                  <div className="spinner"></div> Extracting text from document...
                </div>
              )}

              {uploadedFileName && !isParsingFile && (
                <div className="file-success-badge">
                  <CheckCircle2 size={16} className="text-emerald" />
                  <span>Loaded: <strong>{uploadedFileName}</strong></span>
                  <button type="button" className="btn-icon" onClick={handleClearResume}>
                    <Trash2 size={14} />
                  </button>
                </div>
              )}

              {parseError && (
                <div className="file-error-alert">
                  <AlertCircle size={16} /> {parseError}
                </div>
              )}
            </div>
          )}

          {/* Paste Raw Textarea */}
          {activeTab === 'paste' && (
            <div className="textarea-container">
              <textarea
                className="custom-textarea"
                placeholder="Paste the plain text content of your resume here..."
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
                rows={12}
              />
              {uploadedFileName && (
                <div className="parsed-notice">
                  Showing extracted text from <strong>{uploadedFileName}</strong>
                </div>
              )}
            </div>
          )}
        </div>

        {/* JOB DESCRIPTION INPUT COLUMN */}
        <div className="input-column">
          <div className="input-header">
            <div className="input-title">
              <Briefcase className="icon-purple" size={18} />
              <h3>2. Target Job Description</h3>
            </div>
            {jdWordCount > 0 && (
              <span className="word-count-badge">
                {jdWordCount} words
              </span>
            )}
          </div>

          <div className="textarea-container mt-tabs">
            <textarea
              className="custom-textarea"
              placeholder="Paste the target Job Description (responsibilities, required skills, technical requirements)..."
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              rows={14}
            />
          </div>
        </div>
      </div>

      {/* Main Submit Action */}
      <div className="analyze-action-bar">
        <button
          className="btn btn-primary btn-lg analyze-submit-btn"
          onClick={onAnalyze}
          disabled={!resumeText.trim() || !jobDescription.trim() || isAnalyzing}
        >
          {isAnalyzing ? (
            <>
              <div className="spinner"></div> Scanning Resume & Job Match...
            </>
          ) : (
            <>
              <Sparkles size={20} /> Analyze Resume & ATS Match <ArrowRight size={18} />
            </>
          )}
        </button>
        {(!resumeText.trim() || !jobDescription.trim()) && (
          <span className="hint-text">
            * Please provide both a Resume and a Job Description (or click any demo role above).
          </span>
        )}
      </div>
    </section>
  );
}
