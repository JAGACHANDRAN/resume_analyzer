import React, { useState } from 'react';
import Navbar from './components/Navbar';
import InputSection from './components/InputSection';
import Dashboard from './components/Dashboard';
import { analyzeResume } from './utils/analyzerEngine';
import { SAMPLE_PROFILES } from './data/sampleData';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [resumeText, setResumeText] = useState(SAMPLE_PROFILES[0].resumeText);
  const [jobDescription, setJobDescription] = useState(SAMPLE_PROFILES[0].jobDescription);
  const [analysis, setAnalysis] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Apply Dark/Light theme class to body
  React.useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark-mode');
      document.body.classList.remove('light-mode');
    } else {
      document.body.classList.add('light-mode');
      document.body.classList.remove('dark-mode');
    }
  }, [isDarkMode]);

  // Handle Scan Action
  const handleAnalyze = () => {
    if (!resumeText.trim() || !jobDescription.trim()) return;
    setIsAnalyzing(true);
    setTimeout(() => {
      const results = analyzeResume(resumeText, jobDescription);
      setAnalysis(results);
      setIsAnalyzing(false);
    }, 600);
  };

  // Handle Preset Sample Selection
  const handleSelectSample = (sample) => {
    setResumeText(sample.resumeText);
    setJobDescription(sample.jobDescription);
    const results = analyzeResume(sample.resumeText, sample.jobDescription);
    setAnalysis(results);
  };

  // Reset Scan
  const handleReset = () => {
    setResumeText('');
    setJobDescription('');
    setAnalysis(null);
  };

  // Export Printable HTML / PDF Report
  const handleExport = () => {
    if (!analysis) return;
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>ResuMatch AI - Resume & ATS Audit Report</title>
          <style>
            body { font-family: system-ui, sans-serif; padding: 40px; color: #111827; }
            h1 { color: #2563eb; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px; }
            .score-box { background: #f3f4f6; border-radius: 8px; padding: 15px; margin: 15px 0; display: inline-block; width: 30%; text-align: center; }
            .score-num { font-size: 32px; font-weight: bold; color: #2563eb; }
            .section { margin-top: 30px; }
            .tag { display: inline-block; background: #fee2e2; color: #991b1b; padding: 4px 8px; border-radius: 4px; margin: 3px; font-size: 13px; }
            .tag-matched { background: #d1fae5; color: #065f46; }
            ul { line-height: 1.6; }
          </style>
        </head>
        <body>
          <h1>ResuMatch AI - Resume & ATS Analysis Audit Report</h1>
          <p>Generated on: ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}</p>
          
          <div>
            <div class="score-box">
              <div>Overall Resume Score</div>
              <div class="score-num">${analysis.overallScore}/100</div>
            </div>
            <div class="score-box">
              <div>ATS Compatibility</div>
              <div class="score-num">${analysis.atsScore}%</div>
            </div>
            <div class="score-box">
              <div>Skill Match Rate</div>
              <div class="score-num">${analysis.skillMatchPercentage}%</div>
            </div>
          </div>

          <div class="section">
            <h2>Missing Critical Skills (${analysis.missingSkills.length})</h2>
            <div>
              ${analysis.missingSkills.map(s => `<span class="tag">${s.name} (${s.category})</span>`).join('')}
            </div>
          </div>

          <div class="section">
            <h2>Matched Skills (${analysis.matchedSkills.length})</h2>
            <div>
              ${analysis.matchedSkills.map(s => `<span class="tag tag-matched">${s.name}</span>`).join('')}
            </div>
          </div>

          <div class="section">
            <h2>Actionable AI Suggestions</h2>
            <ul>
              ${analysis.suggestions.map(item => `<li><strong>[${item.priority}] ${item.title}:</strong> ${item.description}</li>`).join('')}
            </ul>
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  return (
    <div className="app-layout">
      <Navbar
        onSelectSample={handleSelectSample}
        onReset={handleReset}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
        onExport={handleExport}
        hasResults={!!analysis}
      />

      <main className="main-content">
        <div className="content-container">
          <InputSection
            resumeText={resumeText}
            setResumeText={setResumeText}
            jobDescription={jobDescription}
            setJobDescription={setJobDescription}
            onAnalyze={handleAnalyze}
            onSelectSample={handleSelectSample}
            isAnalyzing={isAnalyzing}
          />

          {analysis && (
            <Dashboard
              analysis={analysis}
              onExport={handleExport}
            />
          )}
        </div>
      </main>

      <footer className="app-footer">
        <div className="footer-container">
          <p>© 2026 ResuMatch AI — Smart Resume & ATS Compatibility Analyzer. Built for Job Seekers & Tech Candidates.</p>
        </div>
      </footer>
    </div>
  );
}
