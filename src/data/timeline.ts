export interface TimelineEntry {
  id: string;
  year: string;
  dateStr: string;
  title: string;
  organizer: string;
  role: string;
  category: 'Hackathon' | 'Competition' | 'Certification' | 'Research';
  summary: string;
  technicalHighlights: string[];
  link?: string;
  badge?: string;
}

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: 'amazon-ml-2026',
    year: '2026',
    dateStr: 'September 2026',
    title: 'Amazon ML Challenge 2026',
    organizer: 'Amazon / Unstop',
    role: 'ML Engineer (Entity Resolution)',
    category: 'Competition',
    badge: 'Macro F0.5 = 0.708',
    summary: 'Multi-source business entity resolution at production scale across 1,732,544 test entities from disparate registries across US, India, and France with zero shared IDs.',
    technicalHighlights: [
      'Engineered multi-pass inverted index blocking reducing search space by > 99.99% with 93.86% candidate recall',
      'Optimized precision-heavy classification threshold achieving official 0.708 Macro F0.5 score',
      'Implemented singleton preservation algorithm safely isolating 228,166 unlinked entities with 0 false merges',
      'Maintained peak memory footprint under 5.87 GB across 1.73M records'
    ],
    link: 'https://github.com/abhijithbhat/amazon-ml-challenge-2026'
  },
  {
    id: 'promptwars-aegisgrid',
    year: '2026',
    dateStr: 'July 2026',
    title: 'Google Hack2Skill PromptWars',
    organizer: 'Google Cloud & Hack2Skill',
    role: 'Lead Full-Stack AI Engineer',
    category: 'Hackathon',
    badge: '107 Automated Tests',
    summary: 'Built AegisGrid 2026, an explainable incident fusion and evacuation routing copilot for stadium safety supervisors deploying on Google Cloud Run.',
    technicalHighlights: [
      'Strict separation between deterministic 0-100 risk math / Dijkstra routing and Gemini text disambiguation',
      'Authored 107 automated unit/integration tests and 27 Playwright checks with 93.54% statements coverage',
      'Enforced human-approval barrier guaranteeing zero unverified autonomous dispatch'
    ],
    link: 'https://github.com/abhijithbhat/aegisgrid-2026'
  },
  {
    id: 'openenv-contentguard',
    year: '2026',
    dateStr: 'September 2026',
    title: 'Meta × HuggingFace OpenEnv Hackathon',
    organizer: 'Meta AI & Hugging Face',
    role: 'AI Safety Researcher',
    category: 'Hackathon',
    badge: 'OpenEnv v1.0 Container',
    summary: 'Developed ContentGuard, a research-grade evaluation environment benchmarking content moderation agents under adversarial prompt injection and asymmetric penalties.',
    technicalHighlights: [
      'Engineered asymmetric reward formulation (0.0 reward for toxic leaks vs. 0.45 for overcautious satire removal)',
      'Built multi-turn prompt injection stress-test vectors challenging agent compliance',
      'Deployed containerized OpenEnv v1.0 sandbox environment to Hugging Face Spaces'
    ],
    link: 'https://github.com/abhijithbhat/openenv-project'
  },
  {
    id: 'anvil-algorythms',
    year: '2026',
    dateStr: 'May 2026',
    title: 'Anvil Hackathon — PCAM Precision Engine',
    organizer: 'Anvil / Team AlgoRythms',
    role: 'Core ML Optimization Lead',
    category: 'Hackathon',
    badge: '+0.115 Δ Accuracy',
    summary: 'Collaborated with Team AlgoRythms (Thejas J, Raghavendra, Abhijith, Dhul Kif) on a dual-objective Predictive Coding Associative Memory engine.',
    technicalHighlights: [
      'Engineered scale-invariant variance-adaptive noise masking controller boosting retrieval accuracy by +0.115',
      'Analytically derived log-space gradient of condition number κ(S) to reduce geometric spread to theoretical ceiling (~1.03x)',
      'Implemented Jacobi preconditioning with bounded [0.1, 10.0] clipping for high-dimensional PCA-MNIST'
    ],
    link: 'https://github.com/abhijithbhat/pcam-algorythms'
  },
  {
    id: 'india-runs-2026',
    year: '2026',
    dateStr: '2026',
    title: 'INDIA.RUNS 2026',
    organizer: 'National Engineering Challenge',
    role: 'Agent Systems Architect',
    category: 'Hackathon',
    badge: '6-Agent Pipeline',
    summary: 'Created LEXIS-BHARAT, a Bharat-native career evidence graph using a six-agent pipeline to validate technical capabilities for non-metro engineering students.',
    technicalHighlights: [
      'Automated repository code artifact extraction and commit authenticity analysis',
      'Constructed interconnected graph linking code syntax patterns to verified competencies'
    ]
  },
  {
    id: 'isro-bah-2026',
    year: '2026',
    dateStr: '2026',
    title: 'ISRO Bharatiya Antariksh Hackathon (BAH 2026)',
    organizer: 'Indian Space Research Organisation (ISRO)',
    role: 'Computer Vision & Geospatial Lead',
    category: 'Hackathon',
    badge: 'Cross-Modal Search',
    summary: 'Developed Anveshak-Sat, enabling cross-modal semantic retrieval of multi-spectral satellite imagery using natural language geographic queries.',
    technicalHighlights: [
      'Bridge geospatial multi-spectral bands with semantic natural language query embeddings',
      'Enabled rapid geographic anomaly and terrain search across remote sensing datasets'
    ]
  },
  {
    id: 'google-hack-to-scale',
    year: '2026',
    dateStr: 'April 2026',
    title: 'Google Hack to Scale — FairHire Dharma',
    organizer: 'Google Developer Student Clubs',
    role: 'Fairness & Bias Researcher',
    category: 'Hackathon',
    badge: 'SHAP + Fairlearn',
    summary: 'Built FairHire Dharma, a forensic AI bias detection and mitigation platform targeting socioeconomic proxy discrimination in Indian hiring datasets.',
    technicalHighlights: [
      'Audited Pincode, College Tier, and Career Gap proxy discrimination via SHAP',
      'Implemented SMOTE data rebalancing proving fairness constraints maintain high predictive accuracy'
    ],
    link: 'https://github.com/abhijithbhat/fairhire-dharma'
  },
  {
    id: 'ibm-certification',
    year: '2026',
    dateStr: 'February 2026',
    title: 'IBM AI Fundamentals Certification',
    organizer: 'IBM SkillsBuild',
    role: 'Certified Candidate',
    category: 'Certification',
    badge: 'IBM Certified',
    summary: 'Verified fundamental mastery across artificial intelligence principles, neural networks, ethical AI, and machine learning pipelines.',
    technicalHighlights: [
      'Foundational deep learning, machine learning lifecycle, and responsible AI governance'
    ]
  }
];
