import React from 'react';
import { CheckCircle2, XCircle, ShieldCheck, AlertTriangle, FileText, UserCheck, CheckSquare } from 'lucide-react';

export default function AtsChecker({ analysis }) {
  const { atsChecklist, atsScore, metricsCount, foundActionVerbs, wordCount } = analysis;

  return (
    <div className="ats-checker-container space-y-6">
      {/* Top Banner */}
      <div className="card ats-score-header-card">
        <div className="ats-score-info">
          <div className="ats-badge-wrap">
            <ShieldCheck size={36} className="text-blue" />
          </div>
          <div>
            <h3>ATS Compliance Audit</h3>
            <p>Evaluating automated parser readability, section structuring, and contact completeness.</p>
          </div>
        </div>
        <div className="ats-score-display">
          <span className="ats-score-val">{atsScore}%</span>
          <span className="ats-score-lbl">Parseability Score</span>
        </div>
      </div>

      {/* Checklist items */}
      <div className="card">
        <h4 className="card-sub-header">Detailed ATS Parseability Checklist</h4>
        <div className="checklist-grid">
          {atsChecklist.map((item) => (
            <div
              key={item.id}
              className={`checklist-card ${item.passed ? 'check-passed' : 'check-failed'}`}
            >
              <div className="check-icon-col">
                {item.passed ? (
                  <CheckCircle2 className="text-emerald" size={22} />
                ) : (
                  <XCircle className="text-rose" size={22} />
                )}
              </div>
              <div className="check-body">
                <div className="check-title-row">
                  <h4 className="check-title">{item.title}</h4>
                  <span className={`impact-tag impact-${item.impact.toLowerCase()}`}>
                    {item.impact} Impact
                  </span>
                </div>
                <p className="check-desc">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Content Quality Metrics */}
      <div className="two-col-grid">
        <div className="card">
          <div className="box-title">
            <UserCheck className="text-purple" size={20} />
            <h3>Action Verbs Found ({foundActionVerbs.length})</h3>
          </div>
          <p className="box-sub">High impact action verbs boost resume readability and leadership impression.</p>

          <div className="flex-tags-wrap">
            {foundActionVerbs.map((verb, idx) => (
              <span key={idx} className="verb-tag">
                {verb}
              </span>
            ))}
            {foundActionVerbs.length === 0 && (
              <span className="text-muted">No strong action verbs identified.</span>
            )}
          </div>
        </div>

        <div className="card">
          <div className="box-title">
            <FileText className="text-blue" size={20} />
            <h3>Length & Word Count</h3>
          </div>
          <div className="metric-stat-box">
            <div className="big-stat">{wordCount}</div>
            <div className="stat-desc">
              {wordCount >= 300 && wordCount <= 1000 ? (
                <span className="text-emerald">✓ Optimal length for 1-2 page ATS resume</span>
              ) : (
                <span className="text-warning">⚠️ Consider trimming or adding more detail</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
