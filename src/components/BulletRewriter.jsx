import React, { useState } from 'react';
import { Sparkles, Copy, Check, Wand2, ArrowRight } from 'lucide-react';
import { generateEnhancedBullet } from '../utils/analyzerEngine';

export default function BulletRewriter({ missingSkills = [] }) {
  const [originalBullet, setOriginalBullet] = useState(
    'Responsible for building dashboard features and working with the backend team.'
  );
  const [selectedSkill, setSelectedSkill] = useState(
    missingSkills.length > 0 ? missingSkills[0].name : 'TypeScript'
  );
  const [enhancedBullet, setEnhancedBullet] = useState('');
  const [copied, setCopied] = useState(false);

  const handleRewrite = (e) => {
    e.preventDefault();
    const result = generateEnhancedBullet(originalBullet, selectedSkill);
    setEnhancedBullet(result);
  };

  const handleCopy = () => {
    if (!enhancedBullet) return;
    navigator.clipboard.writeText(enhancedBullet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bullet-rewriter-container card space-y-6">
      <div className="box-title">
        <Wand2 className="text-purple" size={24} />
        <div>
          <h3>AI Bullet Point Tailoring Assistant</h3>
          <p>Transform weak or passive resume bullet points into high-impact, metrics-driven achievements tailored with target missing skills.</p>
        </div>
      </div>

      <form onSubmit={handleRewrite} className="rewriter-form space-y-4">
        {/* Step 1: Input Bullet */}
        <div className="form-group">
          <label className="form-label">1. Paste Original Resume Bullet Point:</label>
          <textarea
            className="custom-textarea"
            rows={3}
            value={originalBullet}
            onChange={(e) => setOriginalBullet(e.target.value)}
            placeholder="e.g. Responsible for managing software project and team..."
          />
        </div>

        {/* Step 2: Select Target Skill to Incorporate */}
        <div className="form-group">
          <label className="form-label">2. Target Skill / Technology to Seamlessly Weave In:</label>
          <div className="skills-select-wrap">
            <select
              className="custom-select"
              value={selectedSkill}
              onChange={(e) => setSelectedSkill(e.target.value)}
            >
              {missingSkills.map((s, idx) => (
                <option key={idx} value={s.name}>
                  Missing Skill: {s.name} ({s.category})
                </option>
              ))}
              <option value="React.js">React.js</option>
              <option value="TypeScript">TypeScript</option>
              <option value="Python">Python</option>
              <option value="SQL">SQL</option>
              <option value="AWS">AWS Cloud</option>
              <option value="Agile & Scrum">Agile & Scrum</option>
            </select>
          </div>
        </div>

        <button type="submit" className="btn btn-primary btn-md">
          <Sparkles size={16} /> Enhance Bullet Point <ArrowRight size={16} />
        </button>
      </form>

      {/* Enhanced Output Card */}
      {enhancedBullet && (
        <div className="enhanced-result-box">
          <div className="result-header">
            <span className="result-badge"><Sparkles size={14} /> AI Tailored Bullet:</span>
            <button className="btn btn-secondary btn-xs" onClick={handleCopy}>
              {copied ? <><Check size={14} className="text-emerald" /> Copied!</> : <><Copy size={14} /> Copy Bullet</>}
            </button>
          </div>

          <div className="bullet-preview-text">
            • {enhancedBullet}
          </div>
        </div>
      )}
    </div>
  );
}
