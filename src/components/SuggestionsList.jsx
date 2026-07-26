import React, { useState } from 'react';
import { Lightbulb, AlertTriangle, CheckCircle, Copy, Check, Sparkles, ArrowUpRight } from 'lucide-react';

export default function SuggestionsList({ analysis, onNavigateToRewriter }) {
  const { suggestions } = analysis;
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="suggestions-container space-y-6">
      <div className="card suggestions-header-card">
        <div className="box-title">
          <Sparkles className="text-amber" size={24} />
          <div>
            <h3>AI Resume Improvement Suggestions</h3>
            <p>Actionable recommendations to boost your ATS compatibility and interview conversion rate.</p>
          </div>
        </div>
      </div>

      <div className="suggestions-grid">
        {suggestions.map((item) => (
          <div key={item.id} className="card suggestion-card">
            <div className="suggestion-top">
              <span className={`priority-badge priority-${item.priority.toLowerCase()}`}>
                {item.priority} Priority
              </span>
              <span className="category-tag">{item.category}</span>
            </div>

            <h4 className="suggestion-title">{item.title}</h4>
            <p className="suggestion-desc">{item.description}</p>

            <div className="suggestion-footer">
              <button
                className="btn btn-ghost btn-xs"
                onClick={() => handleCopy(item.description, item.id)}
              >
                {copiedId === item.id ? (
                  <>
                    <Check size={13} className="text-emerald" /> Copied Fix
                  </>
                ) : (
                  <>
                    <Copy size={13} /> Copy Suggestion
                  </>
                )}
              </button>

              {item.type === 'skill' && onNavigateToRewriter && (
                <button
                  className="btn btn-secondary btn-xs"
                  onClick={onNavigateToRewriter}
                >
                  Rewrite Bullets <ArrowUpRight size={13} />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
