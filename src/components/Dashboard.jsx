import React, { useState } from 'react';
import { LayoutDashboard, Target, ShieldCheck, Lightbulb, Wand2, Download, CheckCircle2, ArrowRight } from 'lucide-react';
import ScoreGauge from './ScoreGauge';
import SkillAnalysis from './SkillAnalysis';
import AtsChecker from './AtsChecker';
import SuggestionsList from './SuggestionsList';
import BulletRewriter from './BulletRewriter';
import confetti from 'canvas-confetti';

export default function Dashboard({ analysis, onExport }) {
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'skills' | 'ats' | 'suggestions' | 'rewriter'

  // Trigger celebratory confetti if overall score is 80+
  React.useEffect(() => {
    if (analysis && analysis.overallScore >= 80) {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 }
      });
    }
  }, [analysis]);

  if (!analysis) return null;

  const { overallScore, atsScore, skillMatchPercentage, missingSkills, matchedSkills, suggestions } = analysis;

  return (
    <section className="dashboard-section space-y-6">
      {/* Top Scores Overview Grid */}
      <div className="scores-banner-grid">
        <ScoreGauge
          score={overallScore}
          label="Overall Resume Score"
          subtext="Combined score based on skills, ATS rules & metrics."
          size={150}
        />
        <ScoreGauge
          score={atsScore}
          label="ATS Compatibility"
          subtext="Parseability check by Applicant Tracking Systems."
          size={150}
        />
        <ScoreGauge
          score={skillMatchPercentage}
          label="Skill Match Rate"
          subtext={`${matchedSkills.length} matched vs ${missingSkills.length} missing.`}
          size={150}
        />
      </div>

      {/* Navigation Tabs */}
      <div className="dashboard-tabs-bar">
        <button
          className={`dash-tab ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          <LayoutDashboard size={16} /> Summary Overview
        </button>
        <button
          className={`dash-tab ${activeTab === 'skills' ? 'active' : ''}`}
          onClick={() => setActiveTab('skills')}
        >
          <Target size={16} /> Skill Match ({missingSkills.length} Missing)
        </button>
        <button
          className={`dash-tab ${activeTab === 'ats' ? 'active' : ''}`}
          onClick={() => setActiveTab('ats')}
        >
          <ShieldCheck size={16} /> ATS Compliance Audit
        </button>
        <button
          className={`dash-tab ${activeTab === 'suggestions' ? 'active' : ''}`}
          onClick={() => setActiveTab('suggestions')}
        >
          <Lightbulb size={16} /> AI Suggestions ({suggestions.length})
        </button>
        <button
          className={`dash-tab ${activeTab === 'rewriter' ? 'active' : ''}`}
          onClick={() => setActiveTab('rewriter')}
        >
          <Wand2 size={16} /> Bullet Rewriter
        </button>
      </div>

      {/* TAB CONTENT: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="overview-tab space-y-6">
          {/* Quick Alert Bar for missing skills */}
          {missingSkills.length > 0 && (
            <div className="alert-card alert-warning">
              <div className="alert-content">
                <strong>Target Skill Gaps Identified:</strong> Your resume is missing {missingSkills.length} key skills mentioned in the job description including{' '}
                <em>{missingSkills.slice(0, 3).map(s => s.name).join(', ')}</em>.
              </div>
              <button
                className="btn btn-secondary btn-xs"
                onClick={() => setActiveTab('skills')}
              >
                View Skill Gaps <ArrowRight size={14} />
              </button>
            </div>
          )}

          <div className="two-col-grid">
            {/* Top Matched & Missing Skills Preview */}
            <div className="card">
              <div className="box-header">
                <div className="box-title">
                  <Target className="text-blue" size={20} />
                  <h3>Skill Match Highlights</h3>
                </div>
                <button className="btn-link" onClick={() => setActiveTab('skills')}>
                  View All →
                </button>
              </div>

              <div className="skill-mini-preview space-y-3">
                <div>
                  <span className="mini-lbl text-emerald">Matched ({matchedSkills.length}):</span>
                  <div className="mini-tags">
                    {matchedSkills.slice(0, 5).map((s, idx) => (
                      <span key={idx} className="badge badge-success">{s.name}</span>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="mini-lbl text-rose">Missing ({missingSkills.length}):</span>
                  <div className="mini-tags">
                    {missingSkills.slice(0, 5).map((s, idx) => (
                      <span key={idx} className="badge badge-danger">{s.name}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Suggestions Highlights */}
            <div className="card">
              <div className="box-header">
                <div className="box-title">
                  <Lightbulb className="text-amber" size={20} />
                  <h3>Top Recommended Improvements</h3>
                </div>
                <button className="btn-link" onClick={() => setActiveTab('suggestions')}>
                  View All →
                </button>
              </div>

              <div className="suggestions-mini-list space-y-2">
                {suggestions.slice(0, 3).map((item) => (
                  <div key={item.id} className="mini-suggestion-item">
                    <span className={`mini-priority priority-${item.priority.toLowerCase()}`}>
                      {item.priority}
                    </span>
                    <span className="mini-sug-title">{item.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT: SKILLS */}
      {activeTab === 'skills' && <SkillAnalysis analysis={analysis} />}

      {/* TAB CONTENT: ATS AUDIT */}
      {activeTab === 'ats' && <AtsChecker analysis={analysis} />}

      {/* TAB CONTENT: SUGGESTIONS */}
      {activeTab === 'suggestions' && (
        <SuggestionsList
          analysis={analysis}
          onNavigateToRewriter={() => setActiveTab('rewriter')}
        />
      )}

      {/* TAB CONTENT: BULLET REWRITER */}
      {activeTab === 'rewriter' && <BulletRewriter missingSkills={missingSkills} />}
    </section>
  );
}
