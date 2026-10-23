export interface SkillCategory {
  title: string;
  subtitle: string;
  skills: {
    name: string;
    level: string;
    context: string;
  }[];
}

export const TECHNICAL_PRACTICE: SkillCategory[] = [
  {
    title: 'AGENT ORCHESTRATION',
    subtitle: 'State machines, multi-agent pipelines, MCP, and tool binding',
    skills: [
      { name: 'LangGraph', level: 'Production', context: '15-node cyclic state machines, thread persistence, conditional routing' },
      { name: 'FastMCP / Model Context Protocol', level: 'Production', context: 'Standardized agent tool server interfaces in Marginalia' },
      { name: 'AWS Strands Agents SDK', level: 'Core', context: 'Autonomous paper discovery and multi-step reasoning workflows' },
      { name: 'Google ADK / Gemini Tool Calling', level: 'Core', context: 'Structured JSON schema outputs and multi-model fallback cascades' },
      { name: 'State Checkpointing', level: 'Core', context: 'Multi-turn pause/resume via SQLite and durable thread stores' }
    ]
  },
  {
    title: 'GENERATIVE AI & RETRIEVAL',
    subtitle: 'Self-verifying RAG, vector databases, and cross-encoders',
    skills: [
      { name: 'Hybrid Retrieval (Dense + BM25)', level: 'Production', context: 'Reciprocal Rank Fusion (RRF) in RegBrain (+25 pt recall)' },
      { name: 'Dual-Gate Claim Verification', level: 'Production', context: 'Lexical sliding sequence + cross-encoder neural entailment' },
      { name: 'Qdrant Vector Database', level: 'Production', context: 'Payload filtering, multi-category indexing, cosine similarity gates' },
      { name: 'Cross-Encoders', level: 'Core', context: 'ms-marco-MiniLM-L-6-v2 sentence-level entailment scoring (> -1.5)' },
      { name: 'Groq & Gemini APIs', level: 'Production', context: 'Sub-second inference with structured schema guarantees and fallbacks' }
    ]
  },
  {
    title: 'LANGUAGES',
    subtitle: 'Core systems, data engineering, and mobile development',
    skills: [
      { name: 'Python (3.10–3.13)', level: 'Primary', context: 'NumPy, SciPy, PyTorch, scikit-learn, FastAPI, SHAP, Fairlearn' },
      { name: 'TypeScript', level: 'Primary', context: 'Next.js, Node.js, WebRTC state machines, Three.js, strict typing' },
      { name: 'Dart / Flutter', level: 'Advanced', context: 'Cross-platform mobile apps (BuildCrew, Blinkit, WhatsApp UI)' },
      { name: 'SQL', level: 'Core', context: 'PostgreSQL, Supabase, relational schemas, indexing strategies' },
      { name: 'C / C++', level: 'Academic', context: 'Data structures, algorithm complexity analysis, memory models' },
      { name: 'Java', level: 'Academic', context: 'Object-oriented systems, collegiate engineering curriculum' }
    ]
  },
  {
    title: 'BACKENDS & REAL-TIME SYSTEMS',
    subtitle: 'Asynchronous APIs, streaming protocols, and resilient networking',
    skills: [
      { name: 'FastAPI', level: 'Production', context: 'Async endpoints, Pydantic v2 schemas, background tasks, CORS proxies' },
      { name: 'WebRTC & RTCP Telemetry', level: 'Production', context: 'Adaptive 4-tier state machine, zero-disconnect session management' },
      { name: 'Next.js App Router', level: 'Production', context: 'Server Components, API proxies, zero-client-key exposure' },
      { name: 'WebSockets & SSE', level: 'Core', context: 'Real-time telemetry feeds, live supervisor notifications' },
      { name: 'IndexedDB', level: 'Core', context: 'Client-side offline store-and-forward outbox buffering for rural networks' }
    ]
  },
  {
    title: 'CLOUD & DELIVERY',
    subtitle: 'Hermetic containers, serverless compute, and CI/CD',
    skills: [
      { name: 'Docker', level: 'Production', context: 'Multi-stage builds for OpenEnv sandbox and FastAPI backends' },
      { name: 'Google Cloud Run', level: 'Production', context: 'Production deployment of AegisGrid 2026 and FairHire Dharma' },
      { name: 'Hugging Face Spaces', level: 'Production', context: 'Containerized AI safety benchmark deployment (ContentGuard)' },
      { name: 'Vercel & Render', level: 'Production', context: 'Continuous deployment of RegBrain, NyayaLens, TeleThread' },
      { name: 'Supabase & Firestore', level: 'Production', context: 'Row-level security, auth barriers, and real-time document stores' }
    ]
  },
  {
    title: 'TESTING & ENGINEERING RIGOR',
    subtitle: 'Verification harnesses, adversarial safety, and determinism',
    skills: [
      { name: 'OpenEnv v1.0 Framework', level: 'Specialist', context: 'Gym-compatible agent safety environments with asymmetric loss' },
      { name: 'Playwright & E2E Testing', level: 'Production', context: '27 hermetic browser checks with mocked AI responses in AegisGrid' },
      { name: 'Unit / Integration Testing', level: 'Production', context: '107 tests at 93.54% coverage enforcing strict safety contracts' },
      { name: 'SHAP & Fairlearn Audits', level: 'Core', context: 'Demographic parity auditing and proxy-bias forensic decomposition' },
      { name: 'RAGAS Benchmark Harness', level: 'Core', context: 'Automated 38-question regulatory RAG evaluation and hallucination auditing' }
    ]
  }
];
