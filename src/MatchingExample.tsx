import { useState } from 'react'
import { ArrowRight, ArrowUpRight, Check, RotateCcw, Unlink2 } from 'lucide-react'
import { NewTabLink } from './NewTabLink'

const stages = ['Compare', 'Shortlist', 'Decide']

// A guided illustration of two code paths, with no live inference or generated scores.
export function MatchingExample({ repo }: { repo: string }) {
  const [step, setStep] = useState(0)
  const [street, setStreet] = useState(42)
  const sameNumber = street === 42
  const decision = step === stages.length - 1
  const explanation = [
    {
      title: 'Start with the original records.',
      body: sameNumber
        ? 'The business name and street look different. Expanding “Pvt Ltd” and “Rd” reveals how much the records share.'
        : 'The abbreviations are easy to expand. The street numbers, 42 and 84, tell a different story.',
      source: 'normalization.py#L592',
    },
    {
      title: 'Keep this pair for review.',
      body: 'The names match after normalization and both records are in India. That puts the pair on the shortlist. The address still needs a check.',
      source: 'generate_test_candidates.py#L206',
    },
    sameNumber
      ? {
          title: 'Link the records.',
          body: 'The normalized names and addresses agree, including the number 42. This pair can take the exact-match path. Try changing the second number to 84.',
          source: 'score_candidates.py#L418-L440',
        }
      : {
          title: 'Keep the records separate.',
          body: 'The names still match, but 42 and 84 could be two branches. The conflicting address numbers block the link in this example.',
          source: 'score_candidates.py#L145-L161',
        },
  ][step]
  const Verdict = sameNumber ? Check : Unlink2
  return (
    <section id="matching-example" className="matching-example" aria-labelledby="match-title">
      <div className="match-guide">
        <span className="eyebrow">
          <i className="rule" /> Interactive example
        </span>
        <h3 id="match-title">
          One business <em>or two?</em>
        </h3>
        <div className="match-stages" role="group" aria-label="Matching steps">
          {stages.map((label, i) => (
            <button key={label} aria-pressed={i === step} onClick={() => setStep(i)}>
              <span aria-hidden="true">0{i + 1}</span> {label}
            </button>
          ))}
        </div>
      </div>
      <div className="match-records">
        <p>Fictional records illustrating the matching rules.</p>
        <div className="match-record">
          <span className="micro">Record A · India</span>
          <strong>Cedar Loom Works Private Limited</strong>
          <span>
            <b>42</b> Palm Road, Mangaluru
          </span>
        </div>
        <div className="match-record">
          <span className="micro">Record B · India</span>
          <strong>Cedar Loom Works {step ? 'Private Limited' : <mark>Pvt Ltd</mark>}</strong>
          <span>
            <b data-conflict={!sameNumber || undefined}>{street}</b> Palm{' '}
            {step ? 'Road' : <mark>Rd</mark>}, Mangaluru
          </span>
        </div>
        <div className="street-choice" role="group" aria-label="Street number for record B">
          <span>Street number for B</span>
          {[42, 84].map((number) => (
            <button key={number} aria-pressed={street === number} onClick={() => setStreet(number)}>
              {number}
            </button>
          ))}
        </div>
      </div>
      <div className="match-feedback">
        <div className="match-explanation" aria-live="polite" aria-atomic="true">
          <strong>
            {decision && <Verdict size={18} aria-hidden="true" />}
            {explanation.title}
          </strong>
          <p>{explanation.body}</p>
        </div>
        <div className="match-actions">
          <button
            className="btn primary"
            onClick={() => {
              if (decision) setStreet(42)
              setStep(decision ? 0 : step + 1)
            }}
          >
            {decision ? 'Restart' : 'Next step'}
            {decision ? <RotateCcw size={15} /> : <ArrowRight size={16} />}
          </button>
          <NewTabLink className="text-link" href={repo + '/blob/main/src/' + explanation.source}>
            View code <ArrowUpRight size={14} />
          </NewTabLink>
        </div>
      </div>
    </section>
  )
}
