// Comprehensive Skill Taxonomy and Keyword Dictionary
const SKILL_TAXONOMY = {
  // Programming & Frameworks
  'react': { name: 'React.js', category: 'Hard Skills' },
  'react.js': { name: 'React.js', category: 'Hard Skills' },
  'typescript': { name: 'TypeScript', category: 'Hard Skills' },
  'javascript': { name: 'JavaScript', category: 'Hard Skills' },
  'next.js': { name: 'Next.js', category: 'Hard Skills' },
  'nextjs': { name: 'Next.js', category: 'Hard Skills' },
  'vue': { name: 'Vue.js', category: 'Hard Skills' },
  'angular': { name: 'Angular', category: 'Hard Skills' },
  'node.js': { name: 'Node.js', category: 'Hard Skills' },
  'nodejs': { name: 'Node.js', category: 'Hard Skills' },
  'python': { name: 'Python', category: 'Hard Skills' },
  'sql': { name: 'SQL', category: 'Hard Skills' },
  'postgresql': { name: 'PostgreSQL', category: 'Hard Skills' },
  'graphql': { name: 'GraphQL', category: 'Hard Skills' },
  'rest apis': { name: 'REST APIs', category: 'Hard Skills' },
  'rest api': { name: 'REST APIs', category: 'Hard Skills' },
  'html5': { name: 'HTML5', category: 'Hard Skills' },
  'css3': { name: 'CSS3', category: 'Hard Skills' },
  'sass': { name: 'Sass/SCSS', category: 'Hard Skills' },
  'tailwind': { name: 'Tailwind CSS', category: 'Hard Skills' },
  'webpack': { name: 'Webpack', category: 'Tools & Technologies' },
  'vite': { name: 'Vite', category: 'Tools & Technologies' },
  'redux': { name: 'Redux Toolkit', category: 'Hard Skills' },
  'docker': { name: 'Docker', category: 'Tools & Technologies' },
  'kubernetes': { name: 'Kubernetes', category: 'Tools & Technologies' },
  'aws': { name: 'AWS Cloud Services', category: 'Tools & Technologies' },
  'gcp': { name: 'Google Cloud Platform (GCP)', category: 'Tools & Technologies' },
  'ci/cd': { name: 'CI/CD Pipelines', category: 'Tools & Technologies' },
  'git': { name: 'Git & Version Control', category: 'Tools & Technologies' },
  'github': { name: 'GitHub Actions', category: 'Tools & Technologies' },
  'jest': { name: 'Jest Unit Testing', category: 'Tools & Technologies' },
  'cypress': { name: 'Cypress E2E Testing', category: 'Tools & Technologies' },
  'web vitals': { name: 'Core Web Vitals', category: 'Domain Knowledge' },
  'accessibility': { name: 'Accessibility (WCAG)', category: 'Domain Knowledge' },
  'wcag': { name: 'WCAG 2.1 Compliance', category: 'Domain Knowledge' },
  'figma': { name: 'Figma UI/UX', category: 'Tools & Technologies' },
  'webassembly': { name: 'WebAssembly (Wasm)', category: 'Hard Skills' },
  'micro-frontends': { name: 'Micro-frontends', category: 'Hard Skills' },

  // Data Science & AI
  'pytorch': { name: 'PyTorch', category: 'Hard Skills' },
  'tensorflow': { name: 'TensorFlow', category: 'Hard Skills' },
  'scikit-learn': { name: 'Scikit-Learn', category: 'Hard Skills' },
  'xgboost': { name: 'XGBoost', category: 'Hard Skills' },
  'pandas': { name: 'Pandas', category: 'Hard Skills' },
  'numpy': { name: 'NumPy', category: 'Hard Skills' },
  'pyspark': { name: 'PySpark / Spark', category: 'Hard Skills' },
  'spark': { name: 'Apache Spark', category: 'Hard Skills' },
  'nlp': { name: 'Natural Language Processing (NLP)', category: 'Domain Knowledge' },
  'huggingface': { name: 'HuggingFace Transformers', category: 'Tools & Technologies' },
  'bert': { name: 'BERT Models', category: 'Hard Skills' },
  'llm': { name: 'Large Language Models (LLMs)', category: 'Domain Knowledge' },
  'rag': { name: 'Retrieval-Augmented Generation (RAG)', category: 'Domain Knowledge' },
  'pinecone': { name: 'Pinecone Vector DB', category: 'Tools & Technologies' },
  'langchain': { name: 'LangChain', category: 'Tools & Technologies' },
  'tableau': { name: 'Tableau', category: 'Tools & Technologies' },
  'powerbi': { name: 'Power BI', category: 'Tools & Technologies' },
  'power bi': { name: 'Power BI', category: 'Tools & Technologies' },
  'snowflake': { name: 'Snowflake', category: 'Tools & Technologies' },
  'mlflow': { name: 'MLflow', category: 'Tools & Technologies' },
  'mlops': { name: 'MLOps', category: 'Domain Knowledge' },
  'a/b testing': { name: 'A/B Testing & Experimentation', category: 'Domain Knowledge' },

  // Product & Management
  'product strategy': { name: 'Product Strategy', category: 'Hard Skills' },
  'product roadmap': { name: 'Product Roadmap & Vision', category: 'Hard Skills' },
  'user research': { name: 'User Research & Interviews', category: 'Hard Skills' },
  'agile': { name: 'Agile & Scrum Framework', category: 'Soft Skills' },
  'scrum': { name: 'Scrum Leadership', category: 'Soft Skills' },
  'amplitude': { name: 'Amplitude Analytics', category: 'Tools & Technologies' },
  'mixpanel': { name: 'Mixpanel', category: 'Tools & Technologies' },
  'jira': { name: 'Jira & Confluence', category: 'Tools & Technologies' },
  'okrs': { name: 'OKRs & KPI Tracking', category: 'Domain Knowledge' },
  'prd': { name: 'Product Requirement Documents (PRD)', category: 'Domain Knowledge' },
  'prds': { name: 'Product Requirement Documents (PRD)', category: 'Domain Knowledge' },
  'plg': { name: 'Product-Led Growth (PLG)', category: 'Domain Knowledge' },
  'stakeholder management': { name: 'Stakeholder Management', category: 'Soft Skills' },

  // Marketing & Growth
  'google ads': { name: 'Google Ads (Search/Display)', category: 'Tools & Technologies' },
  'meta ads': { name: 'Meta Ads Manager', category: 'Tools & Technologies' },
  'linkedin ads': { name: 'LinkedIn Ads', category: 'Tools & Technologies' },
  'seo': { name: 'Search Engine Optimization (SEO)', category: 'Domain Knowledge' },
  'semrush': { name: 'SEMrush', category: 'Tools & Technologies' },
  'ahrefs': { name: 'Ahrefs', category: 'Tools & Technologies' },
  'ga4': { name: 'Google Analytics 4 (GA4)', category: 'Tools & Technologies' },
  'google analytics': { name: 'Google Analytics 4', category: 'Tools & Technologies' },
  'google tag manager': { name: 'Google Tag Manager', category: 'Tools & Technologies' },
  'hubspot': { name: 'HubSpot CRM', category: 'Tools & Technologies' },
  'cro': { name: 'Conversion Rate Optimization (CRO)', category: 'Domain Knowledge' },
  'copywriting': { name: 'Copywriting & Content Strategy', category: 'Hard Skills' },
  'cac': { name: 'Customer Acquisition Cost (CAC) Optimization', category: 'Domain Knowledge' },
  'ltv': { name: 'Customer Lifetime Value (LTV)', category: 'Domain Knowledge' },

  // Finance & Accounting
  'financial modeling': { name: 'Financial Modeling', category: 'Hard Skills' },
  'dcf': { name: 'Discounted Cash Flow (DCF)', category: 'Domain Knowledge' },
  'lbo': { name: 'Leveraged Buyout (LBO) Modeling', category: 'Domain Knowledge' },
  'fp&a': { name: 'FP&A & Corporate Forecasting', category: 'Domain Knowledge' },
  'variance analysis': { name: 'P&L Variance Analysis', category: 'Domain Knowledge' },
  'budgeting': { name: 'Budgeting & Forecasting', category: 'Hard Skills' },
  'sap': { name: 'SAP S/4HANA ERP', category: 'Tools & Technologies' },
  'excel': { name: 'Advanced Excel & Power Query', category: 'Tools & Technologies' },
  'vba': { name: 'Excel VBA & Macros', category: 'Tools & Technologies' },
  'capex': { name: 'CapEx Planning', category: 'Domain Knowledge' },
  'valuation': { name: 'Valuation Analysis', category: 'Domain Knowledge' },
  'm&a': { name: 'M&A Due Diligence', category: 'Domain Knowledge' },

  // Universal Soft Skills
  'leadership': { name: 'Leadership & Mentorship', category: 'Soft Skills' },
  'communication': { name: 'Executive Communication', category: 'Soft Skills' },
  'problem solving': { name: 'Problem Solving', category: 'Soft Skills' },
  'collaboration': { name: 'Cross-functional Collaboration', category: 'Soft Skills' },
  'mentorship': { name: 'Team Mentorship', category: 'Soft Skills' }
};

// Impact Action Verbs List
const ACTION_VERBS = [
  'spearheaded', 'architected', 'engineered', 'developed', 'optimized',
  'reduced', 'increased', 'generated', 'launched', 'designed', 'built',
  'refactored', 'mentored', 'collaborated', 'integrated', 'championed',
  'deployed', 'designed', 'automated', 'streamlined', 'formulated',
  'led', 'created', 'managed', 'executed', 'conducted', 'crafted',
  'implemented', 'accelerated', 'transformed', 'negotiated', 'expanded'
];

/**
 * Main Analyzer Function
 */
export function analyzeResume(resumeText, jobDescription) {
  if (!resumeText || !jobDescription) {
    return null;
  }

  const cleanResume = resumeText.toLowerCase();
  const cleanJD = jobDescription.toLowerCase();

  // 1. SKILL EXTRACTION & MATCHING
  const jdSkillsMap = new Map();
  const resumeSkillsMap = new Map();

  // Scan skills taxonomy
  Object.keys(SKILL_TAXONOMY).forEach(skillKey => {
    const meta = SKILL_TAXONOMY[skillKey];
    // RegEx match for whole word / phrase
    const regex = new RegExp(`\\b${escapeRegExp(skillKey)}\\b`, 'gi');

    // Count occurrence in JD
    const jdMatches = (cleanJD.match(regex) || []).length;
    if (jdMatches > 0) {
      if (!jdSkillsMap.has(meta.name)) {
        jdSkillsMap.set(meta.name, { ...meta, count: jdMatches });
      }
    }

    // Count occurrence in Resume
    const resumeMatches = (cleanResume.match(regex) || []).length;
    if (resumeMatches > 0) {
      if (!resumeSkillsMap.has(meta.name)) {
        resumeSkillsMap.set(meta.name, { ...meta, count: resumeMatches });
      }
    }
  });

  const targetSkills = Array.from(jdSkillsMap.values());
  const resumeSkills = Array.from(resumeSkillsMap.values());

  const matchedSkills = [];
  const missingSkills = [];

  targetSkills.forEach(skill => {
    if (resumeSkillsMap.has(skill.name)) {
      matchedSkills.push({
        ...skill,
        resumeCount: resumeSkillsMap.get(skill.name).count
      });
    } else {
      missingSkills.push(skill);
    }
  });

  // Calculate Skill Match Percentage
  const skillMatchPercentage = targetSkills.length > 0
    ? Math.round((matchedSkills.length / targetSkills.length) * 100)
    : 75;

  // 2. ATS AUDIT & CHECKLIST
  const atsChecklist = [];

  // Contact Details Check
  const hasEmail = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/.test(resumeText);
  const hasPhone = /(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/.test(resumeText);
  const hasLinkedin = /linkedin\.com/i.test(resumeText);
  const hasPortfolio = /(github\.com|portfolio|\.io|\.com)/i.test(resumeText);

  atsChecklist.push({
    id: 'contact-email',
    title: 'Email Address Present',
    passed: hasEmail,
    impact: 'High',
    description: hasEmail ? 'Valid email detected for recruiter outreach.' : 'No clear email address detected.'
  });

  atsChecklist.push({
    id: 'contact-phone',
    title: 'Phone Number Present',
    passed: hasPhone,
    impact: 'High',
    description: hasPhone ? 'Valid phone number format found.' : 'No phone number format identified.'
  });

  atsChecklist.push({
    id: 'contact-links',
    title: 'Professional Profiles (LinkedIn/GitHub/Portfolio)',
    passed: hasLinkedin || hasPortfolio,
    impact: 'Medium',
    description: (hasLinkedin || hasPortfolio) ? 'LinkedIn or portfolio URL found.' : 'Add LinkedIn profile or GitHub/Portfolio link.'
  });

  // Section Headers Check
  const hasSummary = /(summary|profile|objective|about me)/i.test(resumeText);
  const hasExperience = /(experience|employment|work history|professional background)/i.test(resumeText);
  const hasEducation = /(education|academic|university|degree)/i.test(resumeText);
  const hasSkillsSection = /(skills|technical skills|competencies)/i.test(resumeText);

  atsChecklist.push({
    id: 'section-headers',
    title: 'Standard ATS Section Titles',
    passed: hasExperience && hasEducation && hasSkillsSection,
    impact: 'High',
    description: (hasExperience && hasEducation && hasSkillsSection)
      ? 'All essential sections (Experience, Education, Skills) are clearly labeled.'
      : 'Ensure standard headings (Experience, Education, Skills) are present.'
  });

  // Word Count & Length
  const words = resumeText.trim().split(/\s+/).length;
  const isOptimalLength = words >= 250 && words <= 1200;
  atsChecklist.push({
    id: 'word-count',
    title: 'Optimal Resume Word Count (300 - 1,000 words)',
    passed: isOptimalLength,
    impact: 'Medium',
    description: `Current word count is ${words} words. ${isOptimalLength ? 'Ideal for 1-2 pages.' : 'Too short or too verbose for automated parsers.'}`
  });

  // Action Verbs & Metrics
  const foundActionVerbs = ACTION_VERBS.filter(verb => new RegExp(`\\b${verb}\\b`, 'i').test(resumeText));
  const metricsRegex = /(\d+%\b|\$\d+|\d+\+|\b(increased|reduced|grew|saved|boosted|achieved)\b.*\d+)/gi;
  const metricsMatches = (resumeText.match(metricsRegex) || []).length;

  atsChecklist.push({
    id: 'quantifiable-metrics',
    title: 'Quantifiable Metric Achievements (%, $, Numbers)',
    passed: metricsMatches >= 3,
    impact: 'High',
    description: metricsMatches >= 3
      ? `Found ${metricsMatches} quantifiable result metrics ($ / % / figures).`
      : `Only found ${metricsMatches} quantified metric(s). Add specific numbers to demonstrate impact.`
  });

  // Calculate ATS Score out of 100
  const passedAtsCount = atsChecklist.filter(item => item.passed).length;
  const atsScore = Math.round((passedAtsCount / atsChecklist.length) * 100);

  // 3. OVERALL RESUME SCORE
  // Combined weight: Skill Match (45%), ATS Score (35%), Action Verbs & Metrics (20%)
  const verbScore = Math.min(100, (foundActionVerbs.length / 8) * 100);
  const metricScore = Math.min(100, (metricsMatches / 5) * 100);
  const impactSubscore = (verbScore + metricScore) / 2;

  const overallScore = Math.round(
    (skillMatchPercentage * 0.45) + (atsScore * 0.35) + (impactSubscore * 0.20)
  );

  // 4. ACTIONABLE SUGGESTIONS
  const suggestions = [];

  if (missingSkills.length > 0) {
    const topMissing = missingSkills.slice(0, 4).map(s => s.name).join(', ');
    suggestions.push({
      id: 'sug-missing-skills',
      category: 'Skill Alignment',
      priority: 'High',
      title: `Incorporate High-Relevance Target Skills (${missingSkills.length} missing)`,
      description: `The job description strongly emphasizes: ${topMissing}. Naturally include these in your Work Experience bullets or Skills section if applicable.`,
      type: 'skill'
    });
  }

  if (metricsMatches < 4) {
    suggestions.push({
      id: 'sug-metrics',
      category: 'Impact & Results',
      priority: 'High',
      title: 'Quantify Your Key Achievements with Data',
      description: 'ATS parsers and recruiters prioritize resumes with measurable outcomes (e.g., "Increased sales by 35%", "Reduced load time by 400ms"). Transform passive descriptions into metrics.',
      type: 'impact'
    });
  }

  if (!hasSummary) {
    suggestions.push({
      id: 'sug-summary',
      category: 'Structure & Formatting',
      priority: 'Medium',
      title: 'Add a Targeted Professional Summary',
      description: 'Include a 3-line summary at the top tailored to this specific job title and key value proposition.',
      type: 'formatting'
    });
  }

  if (foundActionVerbs.length < 6) {
    suggestions.push({
      id: 'sug-action-verbs',
      category: 'Tone & Phrasing',
      priority: 'Medium',
      title: 'Strengthen Action Verbs',
      description: `Use active verbs like "Spearheaded", "Architected", "Optimized", or "Pioneered" at the start of bullet points instead of "Responsible for" or "Worked on".`,
      type: 'tone'
    });
  }

  suggestions.push({
    id: 'sug-tailoring',
    category: 'Job Tailoring',
    priority: 'Recommended',
    title: 'Align Resume Header Title to Job Role',
    description: 'Ensure your top resume header matches or mirrors the exact job title in the posting (e.g. "Senior React Engineer").',
    type: 'tailor'
  });

  // KEYWORD FREQUENCY COMPARISON
  const keywordsComparison = extractKeywordFrequencies(resumeText, jobDescription);

  return {
    overallScore,
    atsScore,
    skillMatchPercentage,
    targetSkills,
    matchedSkills,
    missingSkills,
    atsChecklist,
    suggestions,
    metricsCount: metricsMatches,
    foundActionVerbs,
    keywordsComparison,
    wordCount: words
  };
}

/**
 * Helper to extract top keywords frequency
 */
function extractKeywordFrequencies(resumeText, jdText) {
  const stopWords = new Set([
    'the', 'and', 'to', 'of', 'a', 'in', 'for', 'is', 'on', 'that', 'by', 'this',
    'with', 'i', 'you', 'it', 'not', 'or', 'be', 'are', 'from', 'at', 'as', 'your',
    'all', 'have', 'new', 'more', 'an', 'was', 'we', 'will', 'home', 'can', 'us',
    'about', 'if', 'page', 'my', 'has', 'search', 'free', 'but', 'our', 'one',
    'other', 'do', 'no', 'information', 'time', 'they', 'site', 'he', 'up', 'may',
    'what', 'which', 'their', 'news', 'out', 'use', 'any', 'there', 'see', 'only',
    'so', 'his', 'when', 'contact', 'here', 'business', 'who', 'web', 'also', 'now',
    'help', 'get', 'pm', 'view', 'online', 'c', 'e', 'first', 'am', 'been', 'would',
    'how', 'were', 'me', 's', 'services', 'some', 'these', 'click', 'its', 'like',
    'service', 'than', 'find', 'price', 'date', 'back', 'top', 'people', 'had',
    'list', 'name', 'just', 'over', 'state', 'year', 'day', 'into', 'email', 'two',
    'health', 'n', 'world', 're', 'next', 'used', 'go', 'b', 'work', 'last', 'most',
    'products', 'music', 'buy', 'data', 'make', 'them', 'should', 'product', 'system',
    'post', 'her', 'city', 'add', 'policy', 'number', 'such', 'please', 'available',
    'must', 'years', 'experience', 'ability', 'strong', 'skills', 'role', 'team'
  ]);

  const getFrequencies = (text) => {
    const freq = {};
    const words = text.toLowerCase().match(/\b[a-z]{3,}\b/g) || [];
    words.forEach(w => {
      if (!stopWords.has(w)) {
        freq[w] = (freq[w] || 0) + 1;
      }
    });
    return freq;
  };

  const jdFreq = getFrequencies(jdText);
  const resFreq = getFrequencies(resumeText);

  // Sort top 10 JD keywords
  const sortedJdKeywords = Object.entries(jdFreq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10);

  return sortedJdKeywords.map(([word, count]) => ({
    keyword: word.charAt(0).toUpperCase() + word.slice(1),
    jdCount: count,
    resumeCount: resFreq[word] || 0
  }));
}

/**
 * Escapes regex special characters
 */
function escapeRegExp(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Live Bullet Point Enhancer Generator
 */
export function generateEnhancedBullet(originalBullet, selectedSkill) {
  if (!originalBullet.trim()) {
    return 'Please enter a bullet point to enhance.';
  }

  const cleanBullet = originalBullet.trim().replace(/^[•\-\*]\s*/, '');
  const skill = selectedSkill || 'key technology';

  const strongVerbs = ['Spearheaded', 'Architected', 'Engineered', 'Optimized', 'Streamlined', 'Pioneered'];
  const randomVerb = strongVerbs[Math.floor(Math.random() * strongVerbs.length)];

  return `${randomVerb} ${cleanBullet.toLowerCase().replace(/^(responsible for|worked on|helped with|managed)\s*/i, '')}, incorporating ${skill} to drive a 30%+ increase in performance and operational efficiency.`;
}
