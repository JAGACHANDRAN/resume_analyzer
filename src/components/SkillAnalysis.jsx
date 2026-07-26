import React, { useState } from 'react';
import { CheckCircle2, XCircle, AlertTriangle, Layers, Tag, BarChart3 } from 'lucide-react';

export default function SkillAnalysis({ analysis }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const { targetSkills, matchedSkills, missingSkills, skillMatchPercentage, keywordsComparison } = analysis;

  const categories = ['All', 'Hard Skills', 'Soft Skills', 'Tools & Technologies', 'Domain Knowledge'];

  const filterByCategory = (skillsList) => {
    if (selectedCategory === 'All') return skillsList;
    return skillsList.filter(s => s.category === selectedCategory);
  };

  const filteredMatched = filterByCategory(matchedSkills);
  const filteredMissing = filterByCategory(missingSkills);

  return (
    <div className="skill-analysis-container space-y-6">
      {/* Top Overview Cards */}
      <div className="analytics-summary-grid">
        <div className="stat-card border-left-emerald">
          <div className="stat-icon bg-emerald-light">
            <CheckCircle2 size={24} className="text-emerald" />
          </div>
          <div>
            <span className="stat-number">{matchedSkills.length}</span>
            <span className="stat-label">Matched Skills Found</span>
          </div>
        </div>

        <div className="stat-card border-left-rose">
          <div className="stat-icon bg-rose-light">
            <XCircle size={24} className="text-rose" />
          </div>
          <div>
            <span className="stat-number">{missingSkills.length}</span>
            <span className="stat-label">Missing Critical Skills</span>
          </div>
        </div>

        <div className="stat-card border-left-blue">
          <div className="stat-icon bg-blue-light">
            <BarChart3 size={24} className="text-blue" />
          </div>
          <div>
            <span className="stat-number">{skillMatchPercentage}%</span>
            <span className="stat-label">Skill Compatibility Match</span>
          </div>
        </div>
      </div>

      {/* Category Filter Bar */}
      <div className="filter-pill-bar">
        <span className="filter-pill-label"><Layers size={14} /> Category:</span>
        <div className="pills-group">
          {categories.map(cat => (
            <button
              key={cat}
              className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* MISSING SKILLS SECTION (HIGHEST PRIORITY) */}
      <div className="card missing-skills-box">
        <div className="box-header">
          <div className="box-title">
            <XCircle className="text-rose" size={20} />
            <h3>Missing Skills ({filteredMissing.length})</h3>
          </div>
          <span className="badge badge-danger">High Priority Fix</span>
        </div>
        <p className="box-sub">
          These skills were identified in the Job Description but were <strong>not found</strong> in your resume. Incorporate these into your work history or skills section.
        </p>

        {filteredMissing.length === 0 ? (
          <div className="empty-state-success">
            <CheckCircle2 size={28} className="text-emerald" />
            <p>Great job! You have matched all key skills in this category.</p>
          </div>
        ) : (
          <div className="skill-tags-cloud">
            {filteredMissing.map((skill, idx) => (
              <div key={idx} className="skill-tag missing-tag">
                <Tag size={13} />
                <span>{skill.name}</span>
                <span className="tag-cat">{skill.category}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* MATCHED SKILLS SECTION */}
      <div className="card matched-skills-box">
        <div className="box-header">
          <div className="box-title">
            <CheckCircle2 className="text-emerald" size={20} />
            <h3>Matched Skills ({filteredMatched.length})</h3>
          </div>
          <span className="badge badge-success">Verified Match</span>
        </div>

        {filteredMatched.length === 0 ? (
          <p className="text-muted">No skills matched under this category filter.</p>
        ) : (
          <div className="skill-tags-cloud">
            {filteredMatched.map((skill, idx) => (
              <div key={idx} className="skill-tag matched-tag">
                <CheckCircle2 size={13} className="text-emerald" />
                <span>{skill.name}</span>
                <span className="tag-count" title="Occurrences in resume">
                  ({skill.resumeCount}x)
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* KEYWORD DENSITY COMPARISON TABLE */}
      {keywordsComparison && keywordsComparison.length > 0 && (
        <div className="card keyword-density-box">
          <div className="box-header">
            <div className="box-title">
              <BarChart3 className="text-purple" size={20} />
              <h3>Keyword Frequency Comparison (Job vs Resume)</h3>
            </div>
          </div>
          <div className="keyword-bars-grid">
            {keywordsComparison.map((item, idx) => {
              const maxVal = Math.max(item.jdCount, item.resumeCount, 5);
              const jdPct = Math.min(100, Math.round((item.jdCount / maxVal) * 100));
              const resPct = Math.min(100, Math.round((item.resumeCount / maxVal) * 100));
              const isMissing = item.resumeCount === 0;

              return (
                <div key={idx} className="keyword-row">
                  <div className="keyword-name-col">
                    <span className="keyword-label">{item.keyword}</span>
                    {isMissing && <span className="missing-mini-badge">0 in CV</span>}
                  </div>
                  <div className="bars-col">
                    {/* JD Bar */}
                    <div className="bar-wrapper">
                      <span className="bar-sub-label">JD ({item.jdCount}x)</span>
                      <div className="bar-track">
                        <div className="bar-fill bg-purple" style={{ width: `${jdPct}%` }}></div>
                      </div>
                    </div>
                    {/* Resume Bar */}
                    <div className="bar-wrapper">
                      <span className="bar-sub-label">CV ({item.resumeCount}x)</span>
                      <div className="bar-track">
                        <div
                          className={`bar-fill ${isMissing ? 'bg-rose' : 'bg-emerald'}`}
                          style={{ width: `${Math.max(5, resPct)}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
