export const email = 'abhijithmbhat@gmail.com'
export const github = 'https://github.com/abhijithbhat'
export const linkedIn = 'https://www.linkedin.com/in/abhijithmbhat/'
export const leetCode = 'https://leetcode.com/u/abhijith29/'
export const cvFile = '/cv/Abhijith-M-Bhat.pdf'

export const rooms = [
  {
    id: 'ai-systems',
    name: 'AI Systems',
    color: '#345a59',
    material: 'teal',
    remark: 'Retrieval, research & applied ML',
    description: 'A closer look at the models, data and source material behind four of my builds.',
  },
  {
    id: 'developer-tools',
    name: 'Developer Tools',
    color: '#71434c',
    material: 'wine',
    remark: 'Testing & software reliability',
    description: 'Tools for figuring out what went wrong and whether a fix actually holds.',
  },
  {
    id: 'apps',
    name: 'Apps',
    color: '#465b70',
    material: 'slate',
    remark: 'Mobile products',
    description: 'A first look at the mobile product I’m preparing to release.',
  },
  {
    id: 'hackathons',
    name: 'Hackathons',
    color: '#9c6839',
    material: 'ochre',
    remark: 'Events & certificates',
    description: 'The teams, deadlines and challenges that shaped my engineering practice.',
  },
  {
    id: 'coding-practice',
    name: 'Coding Practice',
    color: '#536653',
    material: 'sage',
    remark: 'LeetCode & problem solving',
    description: 'A running record of the problems I’ve worked through on LeetCode.',
  },
] as const
export type RoomId = (typeof rooms)[number]['id']
export type Room = (typeof rooms)[number]
export function roomById(id: string | undefined) {
  return rooms.find((room) => room.id === id)
}

export type Project = {
  id: string
  name: string
  room: RoomId
  category: string
  headline: string
  problem: string
  role: string
  decision: string
  result: string
  repo: string
  demo?: string
  eventWebsite?: string
  stack: string[]
  image: string
  imageAlt: string
  figure: string
}
export const projects: Project[] = [
  {
    id: 'regbrain',
    name: 'RegBrain',
    room: 'ai-systems',
    category: 'Retrieval & verification',
    headline: 'An answer should come with its source.',
    problem:
      'RBI circulars are dense, and one unsupported sentence can change the meaning of an answer. RegBrain retrieves the source material, checks each claim and can withhold an answer.',
    role: 'I built the retrieval pipeline and the two verification checks, then compared the results against a simpler baseline.',
    decision:
      'Keyword and number checks catch mismatches that sound plausible. A second model checks whether the retrieved passage actually supports the claim.',
    result:
      'In the repository’s 38-question evaluation, the system answered 29 questions and abstained on nine.',
    repo: github + '/RegBrain',
    demo: 'https://reg-brain.vercel.app',
    stack: ['Python', 'FastAPI', 'Qdrant', 'Next.js'],
    image: '/media/regbrain.webp',
    imageAlt: 'RegBrain interface with its preset inquiries and regulatory source ledger',
    figure: 'The regulatory question workspace',
  },
  {
    id: 'coinflip',
    name: 'CoinFlip',
    room: 'developer-tools',
    category: 'Developer tooling',
    headline: 'When the same test tells two stories.',
    problem:
      'A test passes once and fails on the next run. CoinFlip repeats it in controlled environments, investigates the failure and checks whether a proposed repair holds up.',
    role: 'On the Nebius × NVIDIA hackathon team, I led the sandbox architecture and brought the investigation pipeline together.',
    decision:
      'Run the original and repaired tests under comparable conditions. Repeated trials give a stronger signal than one green check.',
    result:
      'The investigation produces a trace from the failing run through the proposed fix and its statistical checks.',
    repo: github + '/coinflip',
    demo: 'https://coinflip-nvidia.onrender.com/',
    stack: ['Python', 'FastAPI', 'NVIDIA Nemotron', 'React'],
    image: '/media/coinflip.webp',
    imageAlt: 'CoinFlip statistical investigation interface with its test replay controls',
    figure: 'The test investigation workspace',
  },
  {
    id: 'amazon-ml',
    name: 'Amazon ML Challenge 2026',
    room: 'ai-systems',
    category: 'Machine learning competition',
    headline: 'Finding the same business in noisy records.',
    problem:
      'Different databases describe the same business with different names, addresses and IDs. Comparing every possible pair quickly becomes impractical.',
    role: 'I worked on the entity-resolution pipeline, from fuzzy candidate matching to the classifier that makes the final link.',
    decision:
      'Narrow the search to plausible candidates first. Use a second stage to score the pairs and preserve uncertain records as separate entries.',
    result:
      'The competition solution processed 1.73 million reference entities and recorded a macro F0.5 score of 0.708.',
    repo: github + '/amazon-ml-challenge-2026',
    eventWebsite: 'https://unstop.com/hackathons/crp-amazon-ml-challenge-2026-amazon-1743604',
    stack: ['Python', 'Fuzzy matching', 'Entity resolution'],
    image: '/media/amazon-ml.webp',
    imageAlt:
      'Architecture diagram from the Amazon ML Challenge repository showing entity resolution stages',
    figure: 'The matching pipeline, from the project repository',
  },
  {
    id: 'marginalia',
    name: 'Marginalia',
    room: 'ai-systems',
    category: 'Research agents',
    headline: 'Research notes that remember their evidence.',
    problem:
      'A reading digest is easy to skim and hard to verify. Marginalia finds arXiv papers, ranks them and checks generated claims against the reader’s note collection.',
    role: 'I developed the scheduled research agent for the AWS Agents for Humans hackathon.',
    decision:
      'Keep relevance scoring explicit and place human review at the end of each digest. Review decisions become part of later runs.',
    result:
      'The dashboard brings shortlisted papers, supporting notes and review decisions into a single reading workflow.',
    repo: github + '/Marginalia',
    demo: 'https://marginalia-dashboard.onrender.com/',
    stack: ['AWS Strands', 'Qdrant', 'FastMCP', 'Python'],
    image: '/media/marginalia.webp',
    imageAlt: 'Marginalia project dashboard preview from the repository',
    figure: 'The research review dashboard',
  },
  {
    id: 'clauseiq',
    name: 'ClauseIQ',
    room: 'ai-systems',
    category: 'Document analysis',
    headline: 'Reading a claim decision beside the policy.',
    problem:
      'A rejected insurance claim can refer to wording scattered across long documents. ClauseIQ brings the decision, the relevant clauses and supporting passages together for review.',
    role: 'I built the document ingestion and retrieval flow, rule checks and citation verification in this prototype.',
    decision:
      'Keep the exact policy wording visible beside a finding, so a reader can check the interpretation themselves.',
    result:
      'The prototype produces a clause-by-clause audit trail that a policyholder can review when preparing an appeal.',
    repo: github + '/clauseiq',
    demo: 'https://app.clauseiq.workers.dev/',
    stack: ['FastAPI', 'Gemini', 'PyMuPDF', 'React'],
    image: '/media/clauseiq.webp',
    imageAlt: 'ClauseIQ claim review interface',
    figure: 'The claim review interface',
  },
]

export type Certificate = {
  id: string
  title: string
  issuer: string
  date: string
  result: string
  detail: string
  extension: 'pdf' | 'jpeg'
}
export const certificates: Certificate[] = [
  {
    id: 'promptwars',
    title: 'PromptWars Virtual',
    issuer: 'Google for Developers · Hack2Skill',
    date: 'August 2026',
    result: 'Top 50 · Challenge 4',
    detail: 'AegisGrid earned a certificate of merit in the Smart Stadiums challenge.',
    extension: 'pdf',
  },
  {
    id: 'hackatopia',
    title: 'Hackatopia',
    issuer: 'Yenepoya Institute of Technology',
    date: 'October 2026',
    result: 'FinTech · Top 8 team selection',
    detail:
      'Our team worked on transaction fraud forecasting. The certificate recognizes participation in the 24-hour event.',
    extension: 'jpeg',
  },
  {
    id: 'isro',
    title: 'Bharatiya Antariksh Hackathon',
    issuer: 'ISRO · Hack2Skill',
    date: '2026',
    result: 'Idea submission',
    detail:
      'Team AlgoRythms submitted Anveshak-Sat, a concept for finding satellite imagery across different sensors.',
    extension: 'pdf',
  },
  {
    id: 'anvil',
    title: 'Anvil Hackathon',
    issuer: 'Scaler School of Technology',
    date: 'May 2026',
    result: 'Participation',
    detail:
      'Our team worked on an adaptive noise-masking controller for an associative-memory system at Ascent.',
    extension: 'jpeg',
  },
  {
    id: 'hackfest',
    title: 'Hackfest ’26 CTF',
    issuer: 'Nitte · NMAM Institute of Technology',
    date: 'April 2026',
    result: '10-hour Capture the Flag',
    detail: 'Took part in the team Capture the Flag event on 18–19 April.',
    extension: 'jpeg',
  },
  {
    id: 'nexathon',
    title: 'Nexathon',
    issuer: 'Shree Devi Institute of Technology',
    date: 'October 2025',
    result: '24-hour hackathon',
    detail: 'Built a healthcare prototype with my teammates during the national-level tech summit.',
    extension: 'jpeg',
  },
]
export const milestones = [
  {
    year: '2026',
    date: 'Now',
    title: 'Preparing BuildCrew for release',
    text: 'A Flutter app for student teams to log contributions and give teammates credit. I’m preparing the Google Play release.',
    href: '/rooms/apps',
  },
  {
    year: '2026',
    date: 'October 2026',
    title: 'CoinFlip & Hackatopia',
    text: 'I worked on intermittent test failures at the Nebius × NVIDIA hackathon. At Hackatopia, our FinTech team reached the top eight.',
    href: '/rooms/developer-tools#coinflip',
  },
  {
    year: '2026',
    date: 'September 2026',
    title: 'A month of matching and reading',
    text: 'I worked on large-scale entity matching for the Amazon ML Challenge and built Marginalia for the AWS Agents for Humans hackathon.',
    href: '/rooms/ai-systems#amazon-ml',
  },
  {
    year: '2026',
    date: 'August 2026',
    title: 'A Top 50 finish',
    text: 'AegisGrid earned a PromptWars Virtual Challenge 4 merit certificate.',
    href: '/rooms/hackathons#promptwars',
  },
  {
    year: '2026',
    date: 'April–May 2026',
    title: 'Learning under a deadline',
    text: 'A 10-hour CTF at Nitte, followed by the Anvil Hackathon at Scaler, brought two very different team challenges.',
    href: '/rooms/hackathons#anvil',
  },
  {
    year: '2025',
    date: 'October 2025',
    title: 'Nexathon, Mangaluru',
    text: 'Our team spent 24 hours developing a healthcare prototype at Shree Devi Institute of Technology.',
    href: '/rooms/hackathons#nexathon',
  },
]
export const projectHref = (p: Project) => '/rooms/' + p.room + '#' + p.id
