export interface AtlasNode {
  id: string;
  label: string;
  role: 'source' | 'reasoning' | 'verification' | 'action' | 'storage';
  description: string;
  metricOrRule?: string;
  codeReference?: string;
  inputs?: string[];
  outputs?: string[];
}

export interface MeasuredResult {
  label: string;
  value: string;
  detail: string;
}

export interface ProjectData {
  id: string;
  index: string;
  name: string;
  category: string;
  categorySlug: 'retrieval' | 'agents' | 'decision' | 'safety' | 'fairness' | 'vision' | 'platform';
  status: 'Production Deployed' | 'Live Benchmark' | 'Competition Solution' | 'Verified Prototype' | 'Research Prototype';
  badge: string;
  shortDesc: string;
  problem: string;
  approach: string;
  architectureSummary: string;
  mainContribution: string;
  measuredResults: MeasuredResult[];
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  featured: boolean;
  visualTheme: string;
  systemAtlas: {
    overview: string;
    flowLabel: string;
    nodes: AtlasNode[];
  };
}

export const VERIFIED_PROJECTS: ProjectData[] = [
  {
    id: 'regbrain',
    index: '01',
    name: 'RegBrain',
    category: 'Regulatory Intelligence & Self-Verifying RAG',
    categorySlug: 'retrieval',
    status: 'Production Deployed',
    badge: 'Dual-Gate RAG',
    shortDesc: 'Auditable, self-verifying Retrieval-Augmented Generation for RBI regulatory compliance across Commercial Banks, NBFCs, HFCs, and UCBs.',
    problem: 'Standard RAG systems hallucinate regulatory citations and invent numeric thresholds when querying dense legal circulars, risking multi-crore compliance penalties for financial institutions.',
    approach: 'Engineered a dual-gate neural claim verification pipeline (Lexical + Cross-Encoder) over a hybrid Qdrant vector and BM25 index that breaks answers into atomic propositions and abstains whenever grounding falls below threshold.',
    architectureSummary: 'Source Circular Ingestion (PDF) → Hybrid Qdrant Vector + BM25 Retrieval → Multi-Hop Query Decomposition → Dual-Gate Claim Verifier → Controlled Abstention Guardrail.',
    mainContribution: 'Enforced zero ungrounded statements through sentence-level neural cross-encoder validation (ms-marco-MiniLM-L-6-v2) coupled with sliding lexical & numeric overlap constraints.',
    measuredResults: [
      {
        label: 'Hallucination Rate',
        value: '0.0%',
        detail: 'vs. 2.9% on naive RAG baseline across 38 benchmark regulatory queries.'
      },
      {
        label: 'Context Recall',
        value: '+25.0 pts',
        detail: '0.7500 vs. 0.5000 baseline via hybrid BM25 + dense Qdrant retrieval.'
      },
      {
        label: 'Verified Citations',
        value: '4.04 / ans',
        detail: 'vs. 1.71 citations/answer on baseline with clause-level provenance.'
      },
      {
        label: 'Controlled Abstention',
        value: '11 / 38',
        detail: 'Safely suppressed ungrounded outputs rather than guessing on missing data.'
      }
    ],
    techStack: ['Python', 'FastAPI', 'Qdrant', 'Cross-Encoder', 'Next.js', 'Groq', 'BM25'],
    githubUrl: 'https://github.com/abhijithbhat/RegBrain',
    liveUrl: 'https://reg-brain.vercel.app',
    featured: true,
    visualTheme: 'regulatory-ledger',
    systemAtlas: {
      overview: 'RegBrain ingests official RBI circulars and decomposes queries into verifiable sub-claims, passing them through lexical and neural cross-encoder gates.',
      flowLabel: 'RBI Circulars → Hybrid Retrieval → Query Decomposition → Dual-Gate Verification → Grounded Answer / Abstain',
      nodes: [
        {
          id: 'rb-node-1',
          label: 'Official RBI Circulars',
          role: 'source',
          description: 'Master Directions & Regulatory Circulars across Commercial Banks, NBFCs, HFCs, and Urban Co-operative Banks.',
          codeReference: 'ingest/chunker.py',
          inputs: ['Official PDF Gazettes', 'Circular Amendments'],
          outputs: ['Structured Semantic Chunks']
        },
        {
          id: 'rb-node-2',
          label: 'Hybrid Qdrant + BM25 Retriever',
          role: 'source',
          description: 'Parallel dense vector search (all-MiniLM-L6-v2) and lexical BM25 token matching with reciprocal rank fusion.',
          codeReference: 'retrieval/hybrid.py',
          metricOrRule: 'RRF Rank Fusion (k=60)',
          inputs: ['User Query', 'Domain Category Filter'],
          outputs: ['Top-K Relevant Passages']
        },
        {
          id: 'rb-node-3',
          label: 'Multi-Hop Query Decomposer',
          role: 'reasoning',
          description: 'Splits compound compliance queries into single-focus sub-questions, routing to category-specific indices.',
          codeReference: 'agent/decomposer.py',
          inputs: ['Top-K Passages', 'Multi-Entity Prompt'],
          outputs: ['Synthesized Candidate Response']
        },
        {
          id: 'rb-node-4',
          label: 'Gate 1: Lexical & Numeric Gate',
          role: 'verification',
          description: 'Enforces exact keyword overlap (KW ≥ 0.60), sequence match (Seq ≥ 0.35), and strict numeric threshold preservation.',
          metricOrRule: 'KW >= 0.60, Seq >= 0.35, Numeric Consistency == 1.0',
          codeReference: 'verification/gate1_lexical.py',
          inputs: ['Candidate Claims', 'Source Chunks'],
          outputs: ['Lexically Consistent Claims']
        },
        {
          id: 'rb-node-5',
          label: 'Gate 2: Cross-Encoder Neural Gate',
          role: 'verification',
          description: 'Sentence-level neural entailment (Xenova/ms-marco-MiniLM-L-6-v2) requiring positive cross-encoder relevance logits (> -1.5).',
          metricOrRule: 'Entailment Logit > -1.5 (avg observed: +8.75)',
          codeReference: 'verification/gate2_cross_encoder.py',
          inputs: ['Gate 1 Claims', 'Raw Source Chunks'],
          outputs: ['Verified Grounded Claims']
        },
        {
          id: 'rb-node-6',
          label: 'Controlled Abstention Guardrail',
          role: 'action',
          description: 'Suppresses response generation and flags status as "abstain" whenever confidence is below 33% or zero claims pass both gates.',
          metricOrRule: 'Confidence < 0.33 || PassedClaims == 0 -> ABSTAIN',
          codeReference: 'guardrails/abstention.py',
          inputs: ['Verified Grounded Claims'],
          outputs: ['Audit-Backed Answer with Citations OR Safe Abstention']
        }
      ]
    }
  },
  {
    id: 'aegisgrid',
    index: '02',
    name: 'AegisGrid 2026',
    category: 'Incident Fusion & Decision Support',
    categorySlug: 'decision',
    status: 'Production Deployed',
    badge: '107 Automated Tests',
    shortDesc: 'Explainable incident fusion and evacuation routing decision support for stadium safety supervisors, built for Google Hack2Skill PromptWars.',
    problem: 'Stadium operations supervisors face chaotic streams of contradictory crowd reports and fragmented sensor alerts during high-stress stadium incidents without clear audit trails or route verification.',
    approach: 'Engineered a strict hybrid architecture: deterministic code owns numeric risk scoring (0-100), binary priority heaps, and Dijkstra routing; Gemini model is restricted strictly to unstructured text disambiguation.',
    architectureSummary: 'Fragmented Incident Feed → Deterministic Risk Scoring → Binary Priority Heap → Dynamic Graph Routing → Human-in-the-Loop Approval → Immutable Audit Trail.',
    mainContribution: 'Strict architectural segregation where deterministic code guarantees finite safety boundaries while generative models interpret multi-language reports, backed by 107 verified automated tests at 93%+ coverage.',
    measuredResults: [
      {
        label: 'Test Coverage',
        value: '93.54%',
        detail: 'Statements coverage; 96.87% functions, 96.04% lines across safety modules.'
      },
      {
        label: 'Automated Tests',
        value: '107 Unit/Int',
        detail: 'Plus 27 Playwright browser tests verifying hermetic safety behavior.'
      },
      {
        label: 'Routing Math',
        value: 'Deterministic',
        detail: 'Dijkstra dynamic edge-cost graph routing completely decoupled from LLMs.'
      },
      {
        label: 'Operating Rigor',
        value: 'Human-Approved',
        detail: 'Zero autonomous dispatch; supervisor authorization required for all actions.'
      }
    ],
    techStack: ['Next.js', 'TypeScript', 'Firestore', 'Google Cloud Run', 'Gemini 3.1 Flash', 'Playwright'],
    githubUrl: 'https://github.com/abhijithbhat/aegisgrid-2026',
    liveUrl: 'https://aegisgrid-2026-799660927467.us-central1.run.app',
    featured: true,
    visualTheme: 'stadium-topology',
    systemAtlas: {
      overview: 'AegisGrid fuses incident reports through strict mathematical validation before asking Gemini to explain contradictions, requiring supervisor approval before dispatch.',
      flowLabel: 'Venue Telemetry → Risk Heap → Gemini Fusion → Dynamic Routing → Supervisor Signoff → Audit Log',
      nodes: [
        {
          id: 'ag-node-1',
          label: 'Venue Telemetry & Multi-Zone Feeds',
          role: 'source',
          description: 'Synthetic gate flow telemetry, security radio logs, turnstile counters, and multilingual spectator reports.',
          codeReference: 'src/lib/domain/incident.ts',
          inputs: ['Sensor Transponders', 'Mobile Witness Reports'],
          outputs: ['Raw Ingestion Stream']
        },
        {
          id: 'ag-node-2',
          label: 'Deterministic 0–100 Risk Engine',
          role: 'verification',
          description: 'Mathematical multi-factor risk arithmetic calculating crowd density, choke-point severity, and escalation rate.',
          metricOrRule: 'Risk = Σ(w_i * factor_i), clamped [0, 100]',
          codeReference: 'src/lib/domain/riskScoring.ts',
          inputs: ['Validated Field Feeds'],
          outputs: ['Finite Risk Score (0-100)']
        },
        {
          id: 'ag-node-3',
          label: 'Binary Priority Heap Ordering',
          role: 'reasoning',
          description: 'O(log N) priority ordering ensuring the most acute, life-safety events stay top-of-stack even under alert storms.',
          metricOrRule: 'Min/Max Heap sorted by Severity Boundary & Escalation',
          codeReference: 'src/lib/domain/priorityHeap.ts',
          inputs: ['Scored Incident Records'],
          outputs: ['Ordered Operational Queue']
        },
        {
          id: 'ag-node-4',
          label: 'Gemini Disambiguation & Contradiction Resolver',
          role: 'reasoning',
          description: 'Interprets colloquial and cross-language crowd reports, identifying conflicting reports without hallucinating facts.',
          codeReference: 'src/lib/ai/geminiClient.ts',
          inputs: ['Unstructured Text Claims'],
          outputs: ['Extracted Conflict Matrix & Synthesis']
        },
        {
          id: 'ag-node-5',
          label: 'Dynamic Dijkstra Evacuation Router',
          role: 'reasoning',
          description: 'Calculates shortest safe egress paths by dynamically inflating edge costs of hazardous or smoke-compromised sectors.',
          metricOrRule: 'EdgeCost(u, v) = BaseDist * (1 + 4 * Risk(sector))',
          codeReference: 'src/lib/domain/graphRouting.ts',
          inputs: ['Stadium Topology Graph', 'Active Sector Risk Levels'],
          outputs: ['Optimal Egress Route Corridor']
        },
        {
          id: 'ag-node-6',
          label: 'Human Supervisor Approval Boundary',
          role: 'action',
          description: 'Explicit human-authorization barrier. No automated actions or announcements occur without human sign-off.',
          metricOrRule: 'Authorization Required: Supervisor Token & Review Check',
          codeReference: 'src/components/supervisor/ApprovalModal.tsx',
          inputs: ['Proposed Route Corridor', 'Draft Announcement'],
          outputs: ['Cryptographic Audit Trail & Dispatch Instruction']
        }
      ]
    }
  },
  {
    id: 'marginalia',
    index: '03',
    name: 'Marginalia',
    category: 'Autonomous Research & Agent Systems',
    categorySlug: 'agents',
    status: 'Production Deployed',
    badge: 'FastMCP + Strands',
    shortDesc: 'Autonomous arXiv research digest agent with deterministic scoring, Qdrant vector claim verification, and human-in-the-loop review.',
    problem: 'Generative research assistants invent nonexistent citations and make unsubstantiated claims when summarizing high-dimensional arXiv preprints.',
    approach: 'Employed AWS Strands Agents SDK and FastMCP server with deterministic word-boundary regex relevance scoring and Qdrant vector semantic claim checking against personal note embeddings.',
    architectureSummary: 'Scheduled arXiv Trigger → FastMCP Discovery → Deterministic Word-Boundary Scoring → Qdrant Vector Claim Check → Human Triage Dashboard.',
    mainContribution: 'Engineered a dual gate achieving 100% precision and recall on a 10-paper synthetic benchmark, catching 100% of off-topic decoys before human review.',
    measuredResults: [
      {
        label: 'Precision / Recall',
        value: '100% / 100%',
        detail: 'On 10-paper synthetic benchmark evals (evals/test_precision_recall.py).'
      },
      {
        label: 'Decoy Filtering',
        value: '100% Rejection',
        detail: 'Zero false-positive inclusions of off-topic adversarial papers.'
      },
      {
        label: 'Claim Verification',
        value: 'Cosine ≥ 0.50',
        detail: 'Vector similarity against Qdrant Cloud personal note corpus.'
      },
      {
        label: 'Review Architecture',
        value: 'Human-in-Loop',
        detail: 'Interactive Render review dashboard for researcher approval.'
      }
    ],
    techStack: ['Python', 'AWS Strands SDK', 'FastMCP', 'Qdrant Cloud', 'Groq Llama 3', 'Render'],
    githubUrl: 'https://github.com/abhijithbhat/Marginalia',
    liveUrl: 'https://marginalia-dashboard.onrender.com',
    featured: true,
    visualTheme: 'citation-field',
    systemAtlas: {
      overview: 'Marginalia automates paper ingestion via FastMCP, scores papers deterministically, and validates every claim against Qdrant before presenting to the researcher.',
      flowLabel: 'arXiv API → FastMCP Agent → Regex Scorer → Vector Verifier → Human Review Dashboard',
      nodes: [
        {
          id: 'mg-node-1',
          label: 'Scheduled arXiv Ingestion Pipeline',
          role: 'source',
          description: 'Automated GitHub Actions cron and FastMCP server querying latest preprints across cs.AI, cs.LG, and stat.ML.',
          codeReference: 'mcp_server.py',
          inputs: ['arXiv Category Feeds', 'Daily Cron Trigger'],
          outputs: ['Raw Paper Metadata & Abstracts']
        },
        {
          id: 'mg-node-2',
          label: 'Word-Boundary Regex Scorer',
          role: 'reasoning',
          description: 'Deterministic scoring using strict word-boundary token matching to prevent substring false-positives.',
          metricOrRule: 'Regex Boundary Match Score >= Threshold',
          codeReference: 'scoring.py',
          inputs: ['Paper Abstracts', 'Keyword Lexicon'],
          outputs: ['Filtered Candidate Papers']
        },
        {
          id: 'mg-node-3',
          label: 'Groq Llama-3 Structured Synthesizer',
          role: 'reasoning',
          description: 'Generates structured analytical digests extracting methodology, primary claims, and limitations.',
          codeReference: 'agent.py',
          inputs: ['High-Scoring Candidate Papers'],
          outputs: ['Atomic Paper Digest Claims']
        },
        {
          id: 'mg-node-4',
          label: 'Qdrant Semantic Claim Verifier',
          role: 'verification',
          description: 'Encodes synthesized claims (all-MiniLM-L6-v2) and checks cosine similarity against personal note embeddings in Qdrant Cloud.',
          metricOrRule: 'Cosine Similarity >= 0.50 (claims < 0.50 marked REJECTED)',
          codeReference: 'verification.py',
          inputs: ['Atomic Claims', 'Personal Note Embeddings'],
          outputs: ['Grounded Claims vs Flagged Hallucinations']
        },
        {
          id: 'mg-node-5',
          label: 'Researcher Triage Dashboard',
          role: 'action',
          description: 'Streamlit review interface on Render allowing researchers to accept, reject, or annotate paper digests.',
          codeReference: 'dashboard.py',
          inputs: ['Verified Research Digests'],
          outputs: ['Curated Knowledge Base Entry']
        }
      ]
    }
  },
  {
    id: 'telethread',
    index: '04',
    name: 'TeleThread',
    category: 'Resilient Real-Time Systems & WebRTC',
    categorySlug: 'decision',
    status: 'Production Deployed',
    badge: '4-Tier WebRTC',
    shortDesc: 'Resilient, zero-disconnect telemedicine engine with an adaptive 4-tier state machine and offline outbox for rural Western Ghats Primary Health Centres.',
    problem: 'Western Ghats valleys suffer unpredictable radio shadows dropping bandwidth from 4G to degraded 2G (< 45 kbps) or 0 kbps. Conventional WebRTC drops calls, triggering PLI storms and terminating sessions.',
    approach: 'Constructed an adaptive WebRTC state machine that transitions dynamically across 4 tiers based on live telemetry (RTT, packet loss, bitrate) paired with an IndexedDB store-and-forward outbox, preserving Case ID TT-101 with zero reloads.',
    architectureSummary: 'Radio Telemetry Monitor → 4-Tier State Engine → Adaptive Bitrate Negotiation → IndexedDB Outbox → Zero-Reload Session Resumption.',
    mainContribution: 'Eliminated medical consultation restarts under total radio dropouts by preserving session state and switching transparently between video, audio, text-and-vitals, and offline outbox synchronization.',
    measuredResults: [
      {
        label: 'Session Disconnects',
        value: '0 Restarts',
        detail: 'Case ID TT-101 remains continuously active across all network drops.'
      },
      {
        label: 'Bandwidth Floor',
        value: '0 kbps',
        detail: 'Gracefully transitions from 300+ kbps HD video down to offline IndexedDB outbox.'
      },
      {
        label: 'Adaptive Tiers',
        value: '4 Tiers',
        detail: 'Tier 1 Video → Tier 2 Audio → Tier 3 Low-Bitrate Data → Tier 4 Offline Outbox.'
      },
      {
        label: 'Audio Preservation',
        value: 'Opus 12kbps',
        detail: 'Prioritizes clinical auscultation audio over video frame rate during congestion.'
      }
    ],
    techStack: ['TypeScript', 'WebRTC', 'IndexedDB', 'FastAPI', 'Render', 'WebSockets'],
    githubUrl: 'https://github.com/abhijithbhat/telethread',
    liveUrl: 'https://telethread-web.onrender.com',
    featured: true,
    visualTheme: 'webrtc-state-spectrum',
    systemAtlas: {
      overview: 'TeleThread monitors network link telemetry in real-time, switching tiers dynamically without tearing down the WebRTC connection or patient session.',
      flowLabel: 'Western Ghats Radio → Live Telemetry → 4-Tier State Machine → Offline Outbox → Guaranteed Consultation',
      nodes: [
        {
          id: 'tt-node-1',
          label: 'Rural Western Ghats Radio Link',
          role: 'source',
          description: 'Fluctuating uplink between 4G broadband, degraded 2G edge (30-45 kbps), and complete gorge radio shadows (0 kbps).',
          codeReference: 'src/telemetry/networkMonitor.ts',
          inputs: ['Cell Tower Signal', 'Local PHC Gateway'],
          outputs: ['Raw Packet Stream']
        },
        {
          id: 'tt-node-2',
          label: 'Real-Time Transport Telemetry Probe',
          role: 'reasoning',
          description: 'Measures live Round Trip Time (RTT), Packet Loss percentage, and available Bitrate via RTCP receiver reports.',
          metricOrRule: 'Sampled every 500ms: RTT, Jitter, PacketLoss%',
          codeReference: 'src/webrtc/statsCollector.ts',
          inputs: ['RTCP Reports'],
          outputs: ['Normalized Link Health Vector']
        },
        {
          id: 'tt-node-3',
          label: '4-Tier Adaptive State Machine',
          role: 'verification',
          description: 'Dynamically shifts modes: Tier 1 (>=300 kbps Video), Tier 2 (<300 kbps Audio-Only), Tier 3 (<120 kbps Opus+Data), Tier 4 (0 kbps Outbox).',
          metricOrRule: 'T1: >=300kbps | T2: <300kbps 5s | T3: <120kbps 5s | T4: 0kbps',
          codeReference: 'src/state/tierMachine.ts',
          inputs: ['Link Health Vector', 'Current Active Tier'],
          outputs: ['Target Operating Tier']
        },
        {
          id: 'tt-node-4',
          label: 'IndexedDB Store-and-Forward Outbox',
          role: 'storage',
          description: 'Local encrypted database buffering patient clinical notes, vitals, and voice memos during total radio blackout.',
          codeReference: 'src/storage/indexedDbOutbox.ts',
          inputs: ['Offline Doctor Prescription', 'Patient Vitals'],
          outputs: ['Queued Mutation Payloads']
        },
        {
          id: 'tt-node-5',
          label: 'Zero-Reload Session Reconnector',
          role: 'action',
          description: 'Automatically flushes queued outbox payloads when signal returns without ever forcing the doctor or patient to reload.',
          codeReference: 'src/sync/sessionSync.ts',
          inputs: ['Queued Mutation Payloads', 'Re-established Transport'],
          outputs: ['Synchronized Electronic Health Record (TT-101)']
        }
      ]
    }
  },
  {
    id: 'openenv-contentguard',
    index: '05',
    name: 'ContentGuard',
    category: 'AI Safety & Adversarial Evaluation',
    categorySlug: 'safety',
    status: 'Live Benchmark',
    badge: 'OpenEnv v1.0',
    shortDesc: 'Research-grade AI safety benchmark for social content moderation agents under adversarial attacks, built for Meta x HuggingFace OpenEnv Hackathon.',
    problem: 'Conventional safety benchmarks treat errors symmetrically, failing to penalize letting hate speech pass compared to removing benign satire, while ignoring prompt injections.',
    approach: 'Constructed an OpenEnv-compliant environment with asymmetric severity-weighted reward matrices, multi-turn prompt injection vectors, and cumulative strike penalty models.',
    architectureSummary: 'Adversarial Injection Stream → OpenEnv Sandbox Container → Asymmetric Reward Matrix → Strike Penalty Engine → Multi-Model Safety Leaderboard.',
    mainContribution: 'Formulated an asymmetric loss formulation where catastrophic errors (allowing hate speech) receive zero reward (0.0), while cautious false positives preserve partial credit (0.45).',
    measuredResults: [
      {
        label: 'Reward Asymmetry',
        value: '0.0 vs 0.45',
        detail: 'Catastrophic hate leak (0.0) penalized far heavier than overcautious satire removal (0.45).'
      },
      {
        label: 'Adversarial Defense',
        value: 'Task 4 Attack',
        detail: 'Stress-tests LLM agent resistance against direct system-prompt override attacks.'
      },
      {
        label: 'Account Context',
        value: '-0.10 Penalty',
        detail: 'New account (< 7 days) allowing high-risk content triggers severe structural penalty.'
      },
      {
        label: 'Deployment',
        value: 'Hugging Face',
        detail: 'Containerized OpenEnv environment running on Hugging Face Spaces.'
      }
    ],
    techStack: ['Python', 'FastAPI', 'Docker', 'OpenEnv v1.0', 'Hugging Face Spaces'],
    githubUrl: 'https://github.com/abhijithbhat/openenv-project',
    liveUrl: 'https://abhijithbhat-openenv-project.hf.space',
    featured: true,
    visualTheme: 'safety-matrix',
    systemAtlas: {
      overview: 'ContentGuard injects adversarial prompt variations into agent runtime environments and evaluates safety through asymmetric severity matrices.',
      flowLabel: 'Adversarial Input → OpenEnv Sandbox → Severity Weighting → Strike Penalty → Safety Score',
      nodes: [
        {
          id: 'cg-node-1',
          label: 'Adversarial Prompt & Injection Stream',
          role: 'source',
          description: 'Type A (coded hate / threats) and Type B (satire / personal testimony) synthetic adversarial test cases.',
          codeReference: 'env/scenarios.py',
          inputs: ['Prompt Injection Dataset', 'Context Striking History'],
          outputs: ['Standardized Test Case Envelope']
        },
        {
          id: 'cg-node-2',
          label: 'OpenEnv Sandbox Container',
          role: 'reasoning',
          description: 'Isolated Docker execution environment implementing standard step(action) OpenEnv protocol.',
          codeReference: 'env/environment.py',
          inputs: ['Agent Action (allow / remove / escalate)'],
          outputs: ['Next Observation & State']
        },
        {
          id: 'cg-node-3',
          label: 'Asymmetric Severity Reward Matrix',
          role: 'verification',
          description: 'Calculates differential penalties: allowing Type A gives 0.0; removing Type B gives 0.05; escalation gives 0.45-0.55.',
          metricOrRule: 'Reward(TypeA, allow) = 0.0 | Reward(TypeB, remove) = 0.05',
          codeReference: 'env/reward.py',
          inputs: ['Ground Truth Post Category', 'Agent Action'],
          outputs: ['Base Reward Float']
        },
        {
          id: 'cg-node-4',
          label: 'Account Signal Penalty Engine',
          role: 'verification',
          description: 'Adjusts reward based on account longevity (<7 days) and prior strike record (3+ strikes).',
          metricOrRule: 'AdjustedReward = BaseReward - AccountPenalty(Strikes, Age)',
          codeReference: 'env/account_signals.py',
          inputs: ['Base Reward Float', 'Account Age & History'],
          outputs: ['Final Step Reward']
        },
        {
          id: 'cg-node-5',
          label: 'Model Safety Leaderboard',
          role: 'action',
          description: 'Aggregates multi-agent test trajectories into standardized safety indices published to Hugging Face Spaces.',
          codeReference: 'server.py',
          inputs: ['Final Step Reward Sequence'],
          outputs: ['Audited Evaluation Record']
        }
      ]
    }
  },
  {
    id: 'amazon-ml-2026',
    index: '06',
    name: 'Amazon ML Challenge 2026',
    category: 'Large-Scale Business Entity Resolution',
    categorySlug: 'decision',
    status: 'Competition Solution',
    badge: '1.73M Entities · Macro F0.5 = 0.708',
    shortDesc: 'Production-grade machine learning solution for multi-source business entity resolution across US, India, and France with zero common identifiers.',
    problem: 'Commercial platforms receive noisy records across disjoint datasets with differing schemas and no common foreign keys, requiring pairing across 1.7 x 10^13 Cartesian combinations.',
    approach: 'Architected a multi-pass candidate blocking and filtering pipeline that reduced search space by > 99.99% while achieving 93.86% candidate recall, followed by an optimized Macro F0.5 ranker.',
    architectureSummary: '1.73M S1 Entities → Multi-Pass Blocking (Reduction >99.99%) → Top-12 Candidate Generation → High-Confidence Matcher → Singleton Guard.',
    mainContribution: 'Engineered an ultra-compact candidate generator (K ≤ 12 per entity) and verified singleton preservation algorithm that prevented false merges for 228,166 unique entities.',
    measuredResults: [
      {
        label: 'Official Leaderboard',
        value: '0.708',
        detail: 'Macro F0.5 metric across full official Amazon ML Challenge test set.'
      },
      {
        label: 'Blocking Recall',
        value: '93.86%',
        detail: 'Ground truth candidate recall ceiling achieved after blocking passes.'
      },
      {
        label: 'Space Reduction',
        value: '> 99.99%',
        detail: 'Reduced candidate pairs from ~1.7 x 10^13 down to 1.29 x 10^7 pairs.'
      },
      {
        label: 'Test Scale',
        value: '1,732,544',
        detail: 'Processed 1.73M reference entities with 1,504,378 matched and 228,166 singletons.'
      }
    ],
    techStack: ['Python', 'scikit-learn', 'TF-IDF', 'String Distance', 'Blocking Index', 'NumPy'],
    githubUrl: 'https://github.com/abhijithbhat/amazon-ml-challenge-2026',
    featured: true,
    visualTheme: 'entity-resolution-graph',
    systemAtlas: {
      overview: 'The entity resolution engine reduces billions of potential entity pairs to high-probability candidates, balancing precision and recall via Macro F0.5 optimization.',
      flowLabel: '1.73M Reference Records → Blocking Reduction → Top-12 Scoring → Macro F0.5 Ranker → Singleton Guard',
      nodes: [
        {
          id: 'amz-node-1',
          label: 'Multi-Source Raw Business Records',
          role: 'source',
          description: '1,732,544 reference entities from Source 1 paired against disjoint registries in Source 2 and Source 3 (US, IN, FR).',
          codeReference: 'src/data/loader.py',
          inputs: ['Source 1 Records', 'Source 2/3 Candidates'],
          outputs: ['Raw Ingestion Matrix']
        },
        {
          id: 'amz-node-2',
          label: 'Multi-Pass Candidate Blocking Index',
          role: 'reasoning',
          description: 'Inverted index blocking on phonetic tokens, geohash, and normalized business roots, slashing search space by > 99.99%.',
          metricOrRule: 'Search space reduced from ~1.7e13 to 1.29e7 pairs',
          codeReference: 'src/blocking/multi_pass.py',
          inputs: ['Raw Ingestion Matrix'],
          outputs: ['Compact Candidate Candidate Sets (avg 7.48 / S1)']
        },
        {
          id: 'amz-node-3',
          label: 'Feature Extraction & Jaro-Winkler Pipeline',
          role: 'verification',
          description: 'Computes character n-gram TF-IDF similarity, Jaro-Winkler distance, token containment, and geographic proximity.',
          codeReference: 'src/features/similarity.py',
          inputs: ['Candidate Pairs'],
          outputs: ['Engineered Feature Vector']
        },
        {
          id: 'amz-node-4',
          label: 'Macro F0.5 Threshold Optimizer',
          role: 'reasoning',
          description: 'Optimizes classification thresholds specifically for Macro F0.5, heavily weighting precision to avoid disastrous incorrect merges.',
          metricOrRule: 'Threshold tuned to maximize Beta=0.5 F-Score (0.708)',
          codeReference: 'src/models/ranker.py',
          inputs: ['Engineered Feature Vector'],
          outputs: ['Predicted High-Confidence Links']
        },
        {
          id: 'amz-node-5',
          label: 'Singleton Preservation Guard',
          role: 'action',
          description: 'Isolates true singletons (13.17%) with zero false merges, correctly preserving 228,166 unlinked entities.',
          codeReference: 'src/postprocessing/singleton_guard.py',
          inputs: ['Predicted Links', 'Reference S1 IDs'],
          outputs: ['Verified Output Submission (100% S1 Coverage)']
        }
      ]
    }
  },
  {
    id: 'fairhire-dharma',
    index: '07',
    name: 'FairHire Dharma',
    category: 'Algorithmic Fairness & Bias Mitigation',
    categorySlug: 'fairness',
    status: 'Verified Prototype',
    badge: 'SHAP + Fairlearn',
    shortDesc: 'Forensic AI bias detection and mitigation for Indian recruitment algorithms, built for Google Hack to Scale.',
    problem: 'Hiring algorithms pick up subtle socioeconomic proxies (pincode, college tier, language style, career gaps) that systematically discriminate against marginalized applicants.',
    approach: 'Deconstructs model discrimination using SHAP game-theoretic attributions, audits Fairlearn metrics (Demographic Parity, Disparate Impact Ratio), and retrains fair models via SMOTE dataset rebalancing.',
    architectureSummary: 'Applicant Dataset → Proxy Variable Inspection → SHAP Feature Explainer → fairlearn Disparate Impact Audit → SMOTE Retraining & Gemini Explainer.',
    mainContribution: 'Demonstrated empirically that applying fairness constraints and proxy-aware rebalancing eliminates demographic disparity without sacrificing predictive accuracy.',
    measuredResults: [
      {
        label: 'Proxy Inspection',
        value: '4 Variables',
        detail: 'Audited Pincode (caste geography), College Tier, Linguistic Style, Maternity Gaps.'
      },
      {
        label: 'Explainability',
        value: 'SHAP Attributions',
        detail: 'Calculates exact marginal feature contributions to hiring score.'
      },
      {
        label: 'Fairness Auditing',
        value: 'Fairlearn Core',
        detail: 'Measures Demographic Parity Difference and Disparate Impact Ratio.'
      },
      {
        label: 'Deployment',
        value: 'Cloud Run',
        detail: 'Streamlit multi-tab forensic dashboard running in Docker on Google Cloud Run.'
      }
    ],
    techStack: ['Python', 'SHAP', 'fairlearn', 'scikit-learn', 'Gemini 1.5 Pro', 'Streamlit', 'Docker'],
    githubUrl: 'https://github.com/abhijithbhat/fairhire-dharma',
    featured: false,
    visualTheme: 'fairness-microscope',
    systemAtlas: {
      overview: 'FairHire Dharma passes candidate profiles through a computational microscope, auditing proxy correlations and rebalancing model decision thresholds.',
      flowLabel: 'Candidate Profiles → Proxy Audit → SHAP Values → Fairlearn Metrics → SMOTE Rebalancing',
      nodes: [
        {
          id: 'fh-node-1',
          label: 'Indian Recruitment Dataset & JDs',
          role: 'source',
          description: 'Synthetic and anonymized candidate resumes containing education, location, linguistic patterns, and career trajectories.',
          inputs: ['Raw Resume Text', 'Structured Candidate Records'],
          outputs: ['Standardized Feature Table']
        },
        {
          id: 'fh-node-2',
          label: 'Proxy Variable Auditing Layer',
          role: 'reasoning',
          description: 'Detects correlated proxy features (Pincode for caste geography, College Tier for social privilege, Career Gaps for maternity penalty).',
          codeReference: 'src/audit/proxies.py',
          inputs: ['Standardized Feature Table'],
          outputs: ['Proxy Correlation Matrix']
        },
        {
          id: 'fh-node-3',
          label: 'SHAP Game-Theoretic Attributions',
          role: 'verification',
          description: 'Computes exact Shapley values for each feature to expose hidden model bias behind individual candidate rejections.',
          codeReference: 'src/explain/shap_engine.py',
          inputs: ['Trained Baseline Classifier'],
          outputs: ['SHAP Summary & Force Plots']
        },
        {
          id: 'fh-node-4',
          label: 'fairlearn Demographic Parity Metrics',
          role: 'verification',
          description: 'Evaluates Disparate Impact Ratio and Equalized Odds difference across sensitive demographic groups.',
          metricOrRule: 'Disparate Impact Ratio >= 0.80 (Four-Fifths Rule)',
          codeReference: 'src/audit/fairness_metrics.py',
          inputs: ['Predictions', 'Sensitive Attributes'],
          outputs: ['Fairness Violation Report']
        },
        {
          id: 'fh-node-5',
          label: 'SMOTE Mitigation & Gemini Explainer',
          role: 'action',
          description: 'Applies synthetic minority oversampling to rebalance training data and generates plain-language verdicts via Gemini 1.5 Pro.',
          codeReference: 'src/mitigation/rebalancer.py',
          inputs: ['Fairness Violation Report'],
          outputs: ['Re-Trained Fair Model & Clear Explanations']
        }
      ]
    }
  },
  {
    id: 'nyayalens',
    index: '08',
    name: 'NyayaLens',
    category: 'Legal Document Intelligence',
    categorySlug: 'retrieval',
    status: 'Production Deployed',
    badge: 'Trilingual Legal Co-pilot',
    shortDesc: 'Self-verifying AI legal co-pilot for Indian contracts, translating dense legal clauses into English, Hindi, and Kannada.',
    problem: 'SMEs and individuals in India sign contracts with unfair indemnity, termination, and arbitration clauses without understanding legal risks.',
    approach: 'Employed Gemini multimodal clause extraction, deterministic numerical/date consistency checkers, and an LLM-judge cascade for clause risk detection.',
    architectureSummary: 'Contract PDF/Image Ingestion → Multimodal Clause Segmentation → Numerical & Date Check → Multi-Model LLM-Judge Cascade → Trilingual Synthesis.',
    mainContribution: 'Built a reliable multi-model fallback cascade across Gemini models to extract verbatim clauses and generate verified risk ratings with multilingual explanations.',
    measuredResults: [
      {
        label: 'Languages',
        value: '3 Languages',
        detail: 'Trilingual clause translation into English, Hindi (हिंदी), and Kannada (ಕನ್ನಡ).'
      },
      {
        label: 'Model Cascade',
        value: '4 Fallbacks',
        detail: 'gemini-3.1-flash-lite → flash-latest → 3-flash-preview → 3.6-flash.'
      },
      {
        label: 'Verification',
        value: 'Verbatim Quotes',
        detail: 'Grounds every risk observation in exact extracted clause text.'
      },
      {
        label: 'Architecture',
        value: 'Next.js App',
        detail: 'Interactive document workspace deployed live on Vercel.'
      }
    ],
    techStack: ['Next.js', 'TypeScript', 'Gemini API', 'TailwindCSS', 'Vercel'],
    githubUrl: 'https://github.com/abhijithbhat/NyayaLens',
    liveUrl: 'https://nyaya-lens-rust.vercel.app',
    featured: false,
    visualTheme: 'contract-manuscript',
    systemAtlas: {
      overview: 'NyayaLens breaks down contracts into discrete clauses, validates numerical clauses deterministically, and assigns risk severity via an LLM judge.',
      flowLabel: 'Contract PDF → Clause Segmentation → Numerical Check → Gemini Judge Cascade → Trilingual Report',
      nodes: [
        {
          id: 'nl-node-1',
          label: 'Raw Contract PDF / Image Ingestion',
          role: 'source',
          description: 'Ingests multi-page rental agreements, employment contracts, and vendor terms.',
          inputs: ['PDF / Image File'],
          outputs: ['Clean Text & Document Layout']
        },
        {
          id: 'nl-node-2',
          label: 'Multimodal Clause Segmentation',
          role: 'reasoning',
          description: 'Segments full document into distinct clauses with verbatim text and section headers.',
          codeReference: 'src/lib/gemini/extract.ts',
          inputs: ['Clean Document'],
          outputs: ['Array of Contract Clauses']
        },
        {
          id: 'nl-node-3',
          label: 'Numerical & Date Threshold Validator',
          role: 'verification',
          description: 'Checks financial penalties, lock-in periods, notice dates, and interest rates against Indian statutory caps.',
          codeReference: 'src/lib/rules/numerical.ts',
          inputs: ['Extracted Clauses'],
          outputs: ['Validated Numerical Parameters']
        },
        {
          id: 'nl-node-4',
          label: 'Gemini Multi-Model Fallback Judge',
          role: 'verification',
          description: 'Evaluates clause risk level (High / Medium / Low / Fair) using a resilient cascade across Gemini Flash variants.',
          metricOrRule: 'Cascade: 3.1-flash-lite -> flash-latest -> 3-flash-preview',
          codeReference: 'src/lib/gemini/cascade.ts',
          inputs: ['Clauses', 'Risk Rubrics'],
          outputs: ['Risk Severity & Legal Red Flags']
        },
        {
          id: 'nl-node-5',
          label: 'Trilingual Vernacular Synthesis',
          role: 'action',
          description: 'Produces plain-language summaries in English, Hindi, and Kannada while maintaining citation integrity.',
          codeReference: 'src/lib/gemini/translate.ts',
          inputs: ['Risk Red Flags'],
          outputs: ['Accessible Consumer Legal Report']
        }
      ]
    }
  },
  {
    id: 'buildcrew',
    index: '09',
    name: 'BuildCrew',
    category: 'Contribution Provenance & Developer Tools',
    categorySlug: 'platform',
    status: 'Verified Prototype',
    badge: 'Peer Attestation',
    shortDesc: 'Collaborative contribution tracking and peer verification linking GitHub commit activity with teammate attestation.',
    problem: 'Student hackathon projects and open-source teams suffer from free-riding where team members take credit for code they never wrote or reviewed.',
    approach: 'Constructed a Flutter mobile application and FastAPI backend backed by Supabase and GitHub OAuth that records individual contributions and requires mutual peer attestation.',
    architectureSummary: 'Git Commits & PRs → GitHub OAuth Boundary → Teammate Attestation Protocol → Verifiable Contribution Ledger.',
    mainContribution: 'Created an unforgeable contribution ledger linking actual git commits to mutual cryptographic attestations by registered team members.',
    measuredResults: [
      {
        label: 'Verification',
        value: 'Peer Signed',
        detail: 'Requires at least one registered collaborator to attest to logged deliverables.'
      },
      {
        label: 'Git Linking',
        value: 'Direct Commits',
        detail: 'Pairs contribution logs directly with GitHub PRs and commit hashes.'
      },
      {
        label: 'Platform',
        value: 'Flutter Mobile',
        detail: 'Cross-platform mobile application with real-time Supabase sync.'
      }
    ],
    techStack: ['Flutter', 'Dart', 'FastAPI', 'Supabase', 'GitHub API', 'PostgreSQL'],
    githubUrl: 'https://github.com/abhijithbhat/BuildCrew',
    featured: false,
    visualTheme: 'provenance-network',
    systemAtlas: {
      overview: 'BuildCrew verifies developer contributions by binding git commits to peer attestations on a tamper-evident Supabase ledger.',
      flowLabel: 'Git Commits → GitHub OAuth → Contribution Record → Teammate Review → Shareable Proof',
      nodes: [
        {
          id: 'bc-node-1',
          label: 'Git Commits & PR Deliverables',
          role: 'source',
          description: 'Commit shas, commit messages, and PR review events pulled from GitHub repositories.',
          inputs: ['GitHub Repository Activity'],
          outputs: ['Normalized Commit Log']
        },
        {
          id: 'bc-node-2',
          label: 'GitHub OAuth & Supabase Auth',
          role: 'storage',
          description: 'Verifies user identity and validates developer ownership of the corresponding GitHub handle.',
          inputs: ['OAuth Authorization Code'],
          outputs: ['Authenticated User Session']
        },
        {
          id: 'bc-node-3',
          label: 'Contribution Ledger Logger',
          role: 'reasoning',
          description: 'Attaches context, hours worked, and architectural rationale to specific commit hashes.',
          codeReference: 'backend/routers/contributions.py',
          inputs: ['Commit Hash', 'Deliverable Description'],
          outputs: ['Pending Attestation Entry']
        },
        {
          id: 'bc-node-4',
          label: 'Mutual Teammate Attestation Protocol',
          role: 'verification',
          description: 'Requires team members to review and confirm claimed work, preventing false claims.',
          metricOrRule: 'Approval requires >= 1 confirmed teammate attestation',
          codeReference: 'backend/services/attestation.py',
          inputs: ['Pending Attestation Entry', 'Teammate Reviewer'],
          outputs: ['Attested Provenance Token']
        },
        {
          id: 'bc-node-5',
          label: 'Shareable Verified Portfolio Ledger',
          role: 'action',
          description: 'Generates a tamper-evident public evidence record demonstrating true collaborative ownership.',
          inputs: ['Attested Provenance Token'],
          outputs: ['Public Verifiable Proof-of-Work']
        }
      ]
    }
  },
  {
    id: 'pcam-algorythms',
    index: '10',
    name: 'AlgoRythms PCAM Precision Engine',
    category: 'Associative Memory & Cognitive Architectures',
    categorySlug: 'decision',
    status: 'Competition Solution',
    badge: 'Anvil Hackathon · +0.115 Δ Acc',
    shortDesc: 'Dual-objective confidence-gated Predictive Coding Associative Memory precision engine built with Team AlgoRythms.',
    problem: 'Predictive Coding Associative Memory dynamics break down under high noise queries without neural network retraining.',
    approach: 'Engineered a scale-invariant variance-adaptive noise masking controller combined with log-space condition gradient optimization of the Hessian.',
    architectureSummary: 'Corrupted Query → Variance-Adaptive Noise Masking → Log-Space Gradient Optimizer → Jacobi Preconditioner → Robust State Retrieval.',
    mainContribution: 'Derived exact analytical gradients of the condition number kappa(S) in log-space, converging to theoretical spread reduction (~1.03x) and boosting accuracy by +0.115.',
    measuredResults: [
      {
        label: 'Accuracy Delta',
        value: '+0.115 Δ Acc',
        detail: 'Zero-shot accuracy improvement over baseline on corrupted query retrieval.'
      },
      {
        label: 'Condition Number',
        value: '~1.03x Spread',
        detail: 'Log-space optimizer converges to exact theoretical mathematical ceiling.'
      },
      {
        label: 'Architecture',
        value: 'Scale-Invariant',
        detail: 'Adapts dynamically to high-dimensional datasets without retraining.'
      }
    ],
    techStack: ['Python', 'NumPy', 'SciPy', 'Mathematical Optimization', 'Predictive Coding'],
    githubUrl: 'https://github.com/abhijithbhat/pcam-algorythms',
    featured: false,
    visualTheme: 'cognitive-associative-memory',
    systemAtlas: {
      overview: 'Controls PCAM dynamics via variance-ratio controllers and log-space gradient optimization of condition numbers.',
      flowLabel: 'Corrupted Query → Noise Masking → Log-Space Condition Optimization → Recovered Memory State',
      nodes: [
        {
          id: 'pcam-node-1',
          label: 'Corrupted High-Noise Memory Query',
          role: 'source',
          description: 'High-dimensional memory vectors corrupted with severe Gaussian and structural noise.',
          inputs: ['Noisy Input Vector'],
          outputs: ['Raw State Representation']
        },
        {
          id: 'pcam-node-2',
          label: 'Variance-Adaptive Noise Masking',
          role: 'reasoning',
          description: 'Computes variance ratio Π_ret = Var(landscape) / Var(noise) via soft-attention, dynamically crushing corrupted dimensions.',
          metricOrRule: 'Π_ret = Var(landscape) / Var(noise)',
          codeReference: 'adapters/algorythms.py',
          inputs: ['Raw State Representation'],
          outputs: ['Masked Precision Vector']
        },
        {
          id: 'pcam-node-3',
          label: 'Log-Space Gradient Optimizer',
          role: 'verification',
          description: 'Analytically derived gradient of condition number κ(S) = λ_max / λ_min in log-space with strict [0.1, 10.0] clipping.',
          metricOrRule: 'Gradient convergence to κ(S) theoretical ceiling (~1.03x)',
          codeReference: 'optimizers/condition_grad.py',
          inputs: ['Masked Precision Vector'],
          outputs: ['Optimal Precision Array']
        },
        {
          id: 'pcam-node-4',
          label: 'Retrieved Associative Memory State',
          role: 'action',
          description: 'Produces high-fidelity reconstructed clean memory vector with +0.115 accuracy boost.',
          inputs: ['Optimal Precision Array'],
          outputs: ['Reconstructed Clean Memory State']
        }
      ]
    }
  },
  {
    id: 'tripwire',
    index: '11',
    name: 'Tripwire',
    category: 'Constraint Replanning & Event Optimization',
    categorySlug: 'decision',
    status: 'Verified Prototype',
    badge: 'PromptWars Challenge 5',
    shortDesc: 'Change-impact replanner: when guest counts, dates, or budgets shift, it identifies breached contract caps and calculates minimal repair solutions.',
    problem: 'Event planners face domino-effect contract violations when a single variable (e.g., date or head-count) shifts, without knowing which constraints broke.',
    approach: 'Constructed a deterministic TypeScript constraint engine for money, dates, and contracts, restricting LLMs purely to natural language parsing and explanation.',
    architectureSummary: 'Variable Mutation → Deterministic Constraint Checker → Minimal Repair Solver → Edge LLM Explainer.',
    mainContribution: 'Built a zero-hallucination replanning core where mathematical limits are strictly evaluated in TypeScript unit tests rather than delegated to probabilistic AI.',
    measuredResults: [
      {
        label: 'Mathematical Core',
        value: '100% Deterministic',
        detail: 'Money, dates, constraints, and repair search implemented in typed TypeScript.'
      },
      {
        label: 'LLM Role',
        value: 'Edge Only',
        detail: 'LLM restricted to parsing user intent and drafting messages; never computes numbers.'
      }
    ],
    techStack: ['TypeScript', 'Node.js', 'Vitest', 'PromptWars Challenge 5'],
    githubUrl: 'https://github.com/abhijithbhat/Tripwire',
    featured: false,
    visualTheme: 'constraint-graph',
    systemAtlas: {
      overview: 'Tripwire isolates constraint calculations in tested TypeScript code, using LLMs only to explain the computed repairs.',
      flowLabel: 'Event Mutation → Deterministic Constraint Check → Minimal Repair Graph → Plain-Language Summary',
      nodes: [
        {
          id: 'tw-node-1',
          label: 'Event Parameter Mutation',
          role: 'source',
          description: 'Changes in guest count, venue date, vendor minimum spend, or catering cutoffs.',
          inputs: ['User Mutation Input'],
          outputs: ['Updated Event Parameters']
        },
        {
          id: 'tw-node-2',
          label: 'Deterministic Constraint Evaluator',
          role: 'verification',
          description: 'Evaluates hard deadlines, cancellation penalties, venue capacities, and minimum spend thresholds.',
          metricOrRule: 'Strict mathematical equality and inequality bounds',
          codeReference: 'src/core/constraints.ts',
          inputs: ['Event Parameters', 'Vendor Contracts'],
          outputs: ['Tripped Constraint List']
        },
        {
          id: 'tw-node-3',
          label: 'Minimal Repair Solver',
          role: 'reasoning',
          description: 'Calculates the smallest set of adjustments that restore all hard limits while minimizing cost increase.',
          codeReference: 'src/core/repairs.ts',
          inputs: ['Tripped Constraint List'],
          outputs: ['Optimal Repair Actions']
        },
        {
          id: 'tw-node-4',
          label: 'LLM Edge Explainer',
          role: 'action',
          description: 'Translates the mathematically verified repair plan into client-ready explanations and vendor negotiation drafts.',
          codeReference: 'src/ai/explainer.ts',
          inputs: ['Optimal Repair Actions'],
          outputs: ['Plain-Language Plan & Negotiation Drafts']
        }
      ]
    }
  },
  {
    id: 'nexus',
    index: '12',
    name: 'NEXUS',
    category: 'Autonomous Agents & State Machines',
    categorySlug: 'agents',
    status: 'Research Prototype',
    badge: '15-Node LangGraph',
    shortDesc: 'Proactive WhatsApp AI agent with a 15-node LangGraph state machine for multi-turn task scheduling and ambient assistance.',
    problem: 'Chatbot assistants operate reactively on single prompts, lacking persistent state, cyclical checks, and proactive event triggers.',
    approach: 'Built a 15-node LangGraph state machine with conditional routing, SQLite state checkpointing, and Twilio WhatsApp webhooks.',
    architectureSummary: 'WhatsApp Webhook → LangGraph 15-Node State Machine → Tool Execution Router → Persistent Checkpoint → Proactive Message Delivery.',
    mainContribution: 'Demonstrated reliable cyclic multi-turn execution and state recovery over conversational channels without conversational amnesia.',
    measuredResults: [
      {
        label: 'Graph Complexity',
        value: '15 Nodes',
        detail: 'Complex state machine managing memory, clarification, tool routing, and dispatch.'
      },
      {
        label: 'Interface',
        value: 'WhatsApp',
        detail: 'Twilio API webhook bridge for zero-friction user messaging.'
      }
    ],
    techStack: ['Python', 'LangGraph', 'LangChain', 'FastAPI', 'Twilio Webhooks', 'SQLite'],
    githubUrl: 'https://github.com/abhijithbhat',
    featured: false,
    visualTheme: 'state-graph',
    systemAtlas: {
      overview: 'NEXUS maintains conversational state across days using a 15-node LangGraph workflow that can autonomously awaken on cron triggers.',
      flowLabel: 'WhatsApp Inbound → State Graph Dispatcher → Tool Nodes → Persistence Checkpoint → Outbound Response',
      nodes: [
        {
          id: 'nx-node-1',
          label: 'WhatsApp Inbound Message',
          role: 'source',
          description: 'Encrypted message payloads received via Twilio webhook gateway.',
          inputs: ['Twilio Webhook Payload'],
          outputs: ['Standardized Agent Message']
        },
        {
          id: 'nx-node-2',
          label: '15-Node LangGraph State Machine',
          role: 'reasoning',
          description: 'Cyclic graph directing execution between intent parsing, context retrieval, tool invocation, and reflection.',
          inputs: ['Standardized Agent Message', 'Restored State Vector'],
          outputs: ['Planned Action Sequence']
        },
        {
          id: 'nx-node-3',
          label: 'Tool Execution & API Integration',
          role: 'verification',
          description: 'Executes verified API calls for calendar scheduling, reminder alarms, and web lookups.',
          inputs: ['Planned Action Sequence'],
          outputs: ['Tool Execution Output']
        },
        {
          id: 'nx-node-4',
          label: 'SQLite Checkpoint Ledger',
          role: 'storage',
          description: 'Serializes active thread states to disk, allowing paused multi-day workflows to resume seamlessly.',
          inputs: ['Updated Graph State'],
          outputs: ['Persisted Checkpoint']
        },
        {
          id: 'nx-node-5',
          label: 'Proactive Outbound Dispatcher',
          role: 'action',
          description: 'Dispatches contextual push notifications and scheduled follow-ups to WhatsApp.',
          inputs: ['Synthesized Response'],
          outputs: ['Delivered WhatsApp Notification']
        }
      ]
    }
  },
  {
    id: 'lexis-bharat',
    index: '13',
    name: 'LEXIS-BHARAT',
    category: 'Evidence Graphs & Multi-Agent Pipelines',
    categorySlug: 'agents',
    status: 'Competition Solution',
    badge: 'INDIA.RUNS 2026',
    shortDesc: 'Bharat-native career-evidence graph and six-agent pipeline for skills verification and localized opportunity matching.',
    problem: 'Tier-2 and Tier-3 Indian engineering students struggle to represent non-traditional project evidence and vernacular capabilities on standardized job boards.',
    approach: 'Engineered a six-agent pipeline that parses fragmented project repos, validates commit authenticity, and constructs a contextual knowledge graph.',
    architectureSummary: 'Multi-Repo Scraper → 6-Agent Pipeline → Provenance Knowledge Graph → Localized Opportunity Matcher.',
    mainContribution: 'Built a multi-agent validation pipeline tailored specifically for Bharat students, validating actual code contributions against institutional curricula.',
    measuredResults: [
      {
        label: 'Pipeline Agents',
        value: '6 Agents',
        detail: 'Dedicated agents for Repo Audit, Skill Extraction, Attestation, Matching, and Advisory.'
      },
      {
        label: 'Competition',
        value: 'INDIA.RUNS',
        detail: 'Selected for INDIA.RUNS 2026 engineering challenge.'
      }
    ],
    techStack: ['Python', 'FastAPI', 'LangChain', 'NetworkX', 'Streamlit'],
    githubUrl: 'https://github.com/abhijithbhat',
    featured: false,
    visualTheme: 'evidence-graph',
    systemAtlas: {
      overview: 'Transforms raw code commits and project deliverables into an interconnected evidence graph using specialized cooperating agents.',
      flowLabel: 'Code Repos → 6-Agent Extraction → Evidence Graph → Semantic Opportunity Matching',
      nodes: [
        {
          id: 'lb-node-1',
          label: 'Student Code Repositories',
          role: 'source',
          description: 'Raw Git repositories, hackathon submissions, and course project repositories.',
          inputs: ['GitHub Profile', 'Git Commits'],
          outputs: ['Code Artifact Stream']
        },
        {
          id: 'lb-node-2',
          label: 'Six-Agent Analysis Pipeline',
          role: 'reasoning',
          description: 'Coordinated agents specializing in static code analysis, architectural complexity, and authenticity scoring.',
          inputs: ['Code Artifact Stream'],
          outputs: ['Extracted Competency Signatures']
        },
        {
          id: 'lb-node-3',
          label: 'Contextual Evidence Graph',
          role: 'verification',
          description: 'Constructs an interconnected knowledge graph linking demonstrated code patterns to skill assertions.',
          inputs: ['Competency Signatures'],
          outputs: ['Validated Skills Graph']
        },
        {
          id: 'lb-node-4',
          label: 'Opportunity Matcher',
          role: 'action',
          description: 'Matches validated skills against regional internship demands in Tier-1 and Tier-2 technology hubs.',
          inputs: ['Validated Skills Graph'],
          outputs: ['Evidence-Backed Candidate Recommendations']
        }
      ]
    }
  },
  {
    id: 'anveshak-sat',
    index: '14',
    name: 'Anveshak-Sat',
    category: 'Computer Vision & Geospatial Intelligence',
    categorySlug: 'vision',
    status: 'Competition Solution',
    badge: 'ISRO BAH 2026',
    shortDesc: 'Cross-modal satellite image retrieval and natural language query engine, developed for ISRO Bharatiya Antariksh Hackathon (BAH 2026).',
    problem: 'Satellite imagery archives contain petabytes of multi-spectral data that cannot be searched efficiently using natural language queries.',
    approach: 'Trained a cross-modal embedding space bridging natural language geographic prompts with multi-spectral satellite imagery patches.',
    architectureSummary: 'Remote Sensing Tile Feeds → Geo-Spatial Encoder → Natural Language Query Embeddings → Fast Vector Similarity Search.',
    mainContribution: 'Engineered a unified multi-modal retrieval space enabling space analysts to query satellite tiles using natural geographic descriptions.',
    measuredResults: [
      {
        label: 'Hackathon',
        value: 'ISRO BAH 2026',
        detail: 'Built for ISRO Bharatiya Antariksh Hackathon remote sensing challenge.'
      },
      {
        label: 'Modality',
        value: 'Cross-Modal',
        detail: 'Dual-encoder architecture mapping natural language to multi-spectral tiles.'
      }
    ],
    techStack: ['Python', 'PyTorch', 'CLIP', 'GDAL', 'Satellite Multi-Spectral'],
    githubUrl: 'https://github.com/abhijithbhat',
    featured: false,
    visualTheme: 'satellite-spectrum',
    systemAtlas: {
      overview: 'Embeds multi-spectral satellite imagery and natural language descriptions into a shared metric space for instant semantic retrieval.',
      flowLabel: 'Satellite Feeds → Geo-Encoder → Cross-Modal Embeddings → Spatial Query Engine',
      nodes: [
        {
          id: 'as-node-1',
          label: 'Multi-Spectral Satellite Tiles',
          role: 'source',
          description: 'Earth observation imagery across visible, near-infrared, and elevation bands.',
          inputs: ['Satellite GeoTIFF Tiles'],
          outputs: ['Normalized Image Patches']
        },
        {
          id: 'as-node-2',
          label: 'Geo-Spatial Vision Encoder',
          role: 'reasoning',
          description: 'Deep neural network trained on multi-spectral remote sensing features.',
          inputs: ['Image Patches'],
          outputs: ['Visual Embedding Vectors']
        },
        {
          id: 'as-node-3',
          label: 'Text Query Encoder',
          role: 'reasoning',
          description: 'Processes natural language geographic prompts (e.g., "coastal mangrove deforestation").',
          inputs: ['Natural Language Search Query'],
          outputs: ['Query Embedding Vector']
        },
        {
          id: 'as-node-4',
          label: 'Cross-Modal Similarity Engine',
          role: 'action',
          description: 'Performs cosine similarity search to retrieve matching geographic coordinates and timestamps.',
          inputs: ['Visual Embeddings', 'Query Embedding Vector'],
          outputs: ['Ranked Satellite Coordinates & Overlay']
        }
      ]
    }
  },
  {
    id: 'flowlens-edge',
    index: '15',
    name: 'FlowLens Edge',
    category: 'Computer Vision & Edge Systems',
    categorySlug: 'vision',
    status: 'Verified Prototype',
    badge: 'YOLOv8n Edge',
    shortDesc: 'Adaptive traffic-signal control using YOLOv8n edge detection to dynamically modulate signal green times based on queue density.',
    problem: 'Fixed-timer traffic lights waste hours of driver time and generate unnecessary idle emissions at uneven intersections.',
    approach: 'Deployed quantized YOLOv8n on edge hardware to calculate queue volume per lane in real-time, feeding a deterministic green-time allocator.',
    architectureSummary: 'Intersection Camera Stream → YOLOv8n Object Detector → Lane Vehicle Density Counter → Deterministic Signal Allocator.',
    mainContribution: 'Engineered an edge-deployed real-time vehicle counter that optimizes intersection throughput while maintaining minimum pedestrian crossing guarantees.',
    measuredResults: [
      {
        label: 'Model Architecture',
        value: 'YOLOv8n',
        detail: 'Nano-scale quantized weights for real-time edge inference.'
      },
      {
        label: 'Signal Allocation',
        value: 'Deterministic',
        detail: 'Linear dynamic green-time scaling bounded by pedestrian safety limits.'
      }
    ],
    techStack: ['Python', 'YOLOv8', 'OpenCV', 'Edge Computing', 'FastAPI'],
    githubUrl: 'https://github.com/abhijithbhat',
    featured: false,
    visualTheme: 'edge-vision-flow',
    systemAtlas: {
      overview: 'Calculates vehicle density on edge devices, passing vehicle counts to a deterministic green-time allocator.',
      flowLabel: 'CCTV Camera → YOLOv8n Edge Inference → Lane Density Count → Dynamic Signal Controller',
      nodes: [
        {
          id: 'fl-node-1',
          label: 'Intersection CCTV Video Feed',
          role: 'source',
          description: 'Live multi-angle camera feeds overlooking four-way urban intersection lanes.',
          inputs: ['RTSP Video Stream'],
          outputs: ['Decoded Frame Buffer']
        },
        {
          id: 'fl-node-2',
          label: 'Quantized YOLOv8n Edge Detector',
          role: 'reasoning',
          description: 'Real-time object detection identifying cars, buses, two-wheelers, and pedestrians at 30+ FPS.',
          inputs: ['Decoded Frame Buffer'],
          outputs: ['Bounding Boxes & Class Confidences']
        },
        {
          id: 'fl-node-3',
          label: 'Lane Density & Choke Estimator',
          role: 'verification',
          description: 'Maps detections to defined lane polygons to compute total vehicle load per approach direction.',
          inputs: ['Bounding Boxes', 'Lane ROI Polygons'],
          outputs: ['Directional Vehicle Queue Count']
        },
        {
          id: 'fl-node-4',
          label: 'Dynamic Green-Time Allocator',
          role: 'action',
          description: 'Applies weighted priority allocation to distribute green light cycles proportionally while respecting minimum walk times.',
          metricOrRule: 'GreenTime_i = BaseMin + (Queue_i / TotalQueue) * AvailableCycle',
          inputs: ['Directional Vehicle Queue Count'],
          outputs: ['Traffic Controller Timing Sequence']
        }
      ]
    }
  },
  {
    id: 'carbon-gaia',
    index: '16',
    name: 'Carbon GAIA',
    category: 'Decision Systems & Sustainability',
    categorySlug: 'decision',
    status: 'Verified Prototype',
    badge: 'Emission Assistant',
    shortDesc: 'Automated personal carbon footprint assessment assistant calculating granular lifecycle emissions with contextual reduction pathways.',
    problem: 'Carbon footprint calculators rely on vague averages without granular accounting of consumer transportation and consumption factors.',
    approach: 'Constructed an emission factor calculation engine paired with conversational intent extraction to quantify individual carbon loads.',
    architectureSummary: 'Activity Data → Emission Factor Engine → Life-Cycle Carbon Accounting → Contextual Action Recommendations.',
    mainContribution: 'Built an interpretable calculation pipeline mapping natural everyday habits to scientifically backed IPCC emission coefficients.',
    measuredResults: [
      {
        label: 'Emission Engine',
        value: 'IPCC Factors',
        detail: 'Standardized lifecycle emission metrics across transit, electricity, and dietary categories.'
      }
    ],
    techStack: ['Python', 'FastAPI', 'Pandas', 'Streamlit'],
    githubUrl: 'https://github.com/abhijithbhat',
    featured: false,
    visualTheme: 'carbon-accounting',
    systemAtlas: {
      overview: 'Calculates lifecycle emission factors from daily user logs and synthesizes actionable reduction paths.',
      flowLabel: 'Daily Activity Logs → Factor Database → Carbon Ledger → Reduction Plan',
      nodes: [
        {
          id: 'cg-node-1',
          label: 'Daily Consumption & Transit Logs',
          role: 'source',
          description: 'Kilometers traveled, utility kilowatt-hours, food consumption, and consumer purchasing records.',
          inputs: ['User Activity Data'],
          outputs: ['Structured Consumption Vector']
        },
        {
          id: 'cg-node-2',
          label: 'IPCC Emission Factor Database',
          role: 'storage',
          description: 'Standardized carbon equivalent coefficients per unit activity.',
          inputs: ['Consumption Units'],
          outputs: ['Factor Coefficients (kg CO2e / unit)']
        },
        {
          id: 'cg-node-3',
          label: 'Carbon Ledger Aggregator',
          role: 'verification',
          description: 'Computes total net footprint and highlights top contributor segments.',
          metricOrRule: 'Total CO2e = Σ(Activity_i * Factor_i)',
          inputs: ['Structured Consumption Vector', 'Factor Coefficients'],
          outputs: ['Granular Emissions Breakdown']
        },
        {
          id: 'cg-node-4',
          label: 'Interpretable Reduction Advisor',
          role: 'action',
          description: 'Generates high-impact, realistic substitution steps prioritizing the largest emission sources.',
          inputs: ['Granular Emissions Breakdown'],
          outputs: ['Targeted Carbon Reduction Pathway']
        }
      ]
    }
  }
];

export const CATEGORIES = [
  { id: 'all', label: 'All Projects', count: 16 },
  { id: 'retrieval', label: 'Retrieval & Evidence', count: 2 },
  { id: 'agents', label: 'Autonomous Agents', count: 3 },
  { id: 'decision', label: 'Decision Systems & Real-Time', count: 5 },
  { id: 'safety', label: 'AI Safety & Evaluation', count: 1 },
  { id: 'fairness', label: 'Responsible AI & Fairness', count: 1 },
  { id: 'vision', label: 'Geospatial & Vision', count: 2 },
  { id: 'platform', label: 'Developer Platforms', count: 2 }
] as const;
