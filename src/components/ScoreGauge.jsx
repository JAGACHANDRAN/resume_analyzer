import React from 'react';

export default function ScoreGauge({ score, label, subtext, size = 160 }) {
  const strokeWidth = 12;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min(100, Math.max(0, score));
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  // Color gradient helper
  let strokeColor = '#ef4444'; // Red (<60)
  let badgeText = 'Needs Work';
  let badgeClass = 'badge-danger';

  if (score >= 80) {
    strokeColor = '#10b981'; // Emerald/Green
    badgeText = 'Exceptional';
    badgeClass = 'badge-success';
  } else if (score >= 65) {
    strokeColor = '#f59e0b'; // Amber
    badgeText = 'Good Match';
    badgeClass = 'badge-warning';
  } else if (score >= 50) {
    strokeColor = '#3b82f6'; // Blue
    badgeText = 'Moderate';
    badgeClass = 'badge-info';
  }

  return (
    <div className="gauge-card">
      <div className="gauge-svg-container" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="gauge-svg">
          {/* Background track circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            className="gauge-bg-circle"
            strokeWidth={strokeWidth}
          />
          {/* Progress circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            className="gauge-progress-circle"
            stroke={strokeColor}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
          />
        </svg>

        {/* Center content */}
        <div className="gauge-content">
          <span className="gauge-score-value" style={{ color: strokeColor }}>
            {score}
          </span>
          <span className="gauge-score-max">/100</span>
        </div>
      </div>

      <div className="gauge-details">
        <h4 className="gauge-label">{label}</h4>
        <span className={`gauge-badge ${badgeClass}`}>{badgeText}</span>
        {subtext && <p className="gauge-subtext">{subtext}</p>}
      </div>
    </div>
  );
}
