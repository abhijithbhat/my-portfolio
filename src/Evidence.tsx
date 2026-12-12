import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { NewTabLink } from './NewTabLink'

const cases = [
  {
    title: 'Answered',
    question: 'What are the KYC requirements for NBFCs?',
    explanation:
      'RegBrain returned an answer with verified claims and links to the underlying passages.',
    file: 'example_answered.json',
  },
  {
    title: 'Withheld',
    question: 'What is RBI’s policy on cryptocurrency exchanges?',
    explanation:
      'The retrieved passages did not ground an answer. The verifier recorded insufficient evidence and stopped.',
    file: 'example_abstain.json',
  },
]

export function Evidence({ repo }: { repo: string }) {
  const [index, setIndex] = useState(0)
  const item = cases[index]
  return (
    <details className="evidence">
      <summary>
        Inside RegBrain’s verifier <span>Two recorded runs</span>
      </summary>
      <div className="evidence-content">
        <div className="evidence-select" role="group" aria-label="Choose a recorded evaluation">
          {cases.map((entry, i) => (
            <button aria-pressed={i === index} key={entry.file} onClick={() => setIndex(i)}>
              {entry.title}
            </button>
          ))}
        </div>
        <div aria-live="polite">
          <h3>{item.question}</h3>
          <p>{item.explanation}</p>
          <NewTabLink
            className="text-link"
            href={repo + '/blob/main/eval/' + item.file}
          >
            Read the recorded run <ArrowUpRight size={14} />
          </NewTabLink>
        </div>
      </div>
    </details>
  )
}
