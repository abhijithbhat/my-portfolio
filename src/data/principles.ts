export interface SystemPrinciple {
  number: string;
  title: string;
  statement: string;
  elaboration: string;
  projectAnchor: {
    projectName: string;
    projectId: string;
    implementationSnippet: string;
    stageIndex: number; // maps to Proof Engine stage
  };
}

export const SYSTEM_PRINCIPLES: SystemPrinciple[] = [
  {
    number: '01',
    title: 'EVIDENCE BEFORE CONFIDENCE',
    statement: 'Retrieval must anchor an intelligent system to verified ground truth. Fluent probabilistic output must never be confused with established fact.',
    elaboration: 'A language model will answer any prompt with identical grammatical confidence, whether it knows the answer or invents it. True engineering begins by isolating retrieval from generation — using hybrid vector and lexical indices to pull ground-truth circulars, before a single synthesis token is generated.',
    projectAnchor: {
      projectName: 'RegBrain',
      projectId: 'regbrain',
      implementationSnippet: 'Dual-gate hybrid Qdrant + BM25 index with Reciprocal Rank Fusion (k=60)',
      stageIndex: 2
    }
  },
  {
    number: '02',
    title: 'VERIFICATION BEFORE TRUST',
    statement: 'Check every candidate claim, inspect numerical bounds, and actively refuse unsupported statements rather than guessing.',
    elaboration: 'Trust is not an emergent property of bigger models; it is a mechanical guarantee built through independent verification gates. Breaking answers into atomic claims, checking numerical thresholds against source texts, and evaluating cross-encoder neural entailment allows a system to safely abstain when evidence is thin.',
    projectAnchor: {
      projectName: 'RegBrain & Marginalia',
      projectId: 'regbrain',
      implementationSnippet: 'Sentence-level cross-encoder entailment (logit > -1.5) with automatic abstention guardrail',
      stageIndex: 4
    }
  },
  {
    number: '03',
    title: 'EVALUATION BEFORE SHIPPING',
    statement: 'Construct meaningful benchmarks, penalize asymmetric mistakes, and actively expose adversarial failure modes.',
    elaboration: 'Standard benchmarks treat errors symmetrically, but in real systems, letting a prompt injection breach safety is catastrophic, while an overcautious review is merely an inconvenience. Testing must evaluate agents under hostile, asymmetric constraints before deploying to production.',
    projectAnchor: {
      projectName: 'ContentGuard (OpenEnv)',
      projectId: 'openenv-contentguard',
      implementationSnippet: 'Asymmetric severity-weighted reward matrix with multi-turn prompt injection stress tests',
      stageIndex: 3
    }
  },
  {
    number: '04',
    title: 'CONTROL BEFORE AUTOMATION',
    statement: 'An autonomous agent must act within explicit constraints. Deterministic math, immutable audit state, and human approval must govern critical actions.',
    elaboration: 'Do not delegate arithmetic, evacuation routing, or life-safety decisions to a probabilistic model. Deterministic code must own numeric risk scores and graph calculations; generative models should only interpret unstructured noise, and human operators must hold the final dispatch authority.',
    projectAnchor: {
      projectName: 'AegisGrid 2026',
      projectId: 'aegisgrid',
      implementationSnippet: '107 tests at 93.5% coverage; deterministic Dijkstra routing decoupled from Gemini interpretation',
      stageIndex: 5
    }
  }
];
