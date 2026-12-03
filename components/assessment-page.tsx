'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Check, RotateCcw } from 'lucide-react'
import type { AssessmentQuestion } from '@/lib/courses'

type Screen = 'ready' | 'question' | 'result'

export function AssessmentPage({ questions, lastScore, passedScore, onResult, onReview }: { questions: AssessmentQuestion[]; lastScore: number | null; passedScore: number | null; onResult: (score: number) => void; onReview: () => void }) {
  const [screen, setScreen] = useState<Screen>('ready')
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState<(number | undefined)[]>(() => Array(questions.length).fill(undefined))
  const [correct, setCorrect] = useState(0)
  const question = questions[current]
  const score = questions.length ? Math.round(correct / questions.length * 100) : 0
  const passed = score >= 70

  function start() {
    setAnswers(Array(questions.length).fill(undefined))
    setCurrent(0)
    setScreen('question')
  }

  function next() {
    if (answers[current] === undefined) return
    if (current < questions.length - 1) {
      setCurrent(current + 1)
    } else {
      const totalCorrect = answers.filter((answer, index) => answer === questions[index].answer).length
      setCorrect(totalCorrect)
      onResult(Math.round(totalCorrect / questions.length * 100))
      setScreen('result')
    }
  }

  if (!questions.length) return <section className="assessment-panel"><div className="assessment-panel-body"><h2>Assessment</h2><p>Sample questions for this course are not available yet.</p></div><div className="assessment-footer"><button type="button" className="assessment-secondary" onClick={onReview}>Back to videos</button></div></section>

  return <section className={`assessment-panel ${screen === 'result' ? 'is-result' : ''}`} aria-label="Assessment">
    {screen === 'ready' ? <>
      <div className="assessment-panel-body assessment-instructions">
        <h2>Assessment</h2><p>Check what you learned in this course.</p>
        {passedScore !== null ? <p className="assessment-previous is-passed">You passed with {passedScore}%. You can take it again to practise. We&apos;ll keep your completed status for your learning record.</p> : lastScore !== null && <p className="assessment-previous">Your last score was {lastScore}%.</p>}
        <ul><li>{questions.length} questions, shown one at a time</li><li>Choose one answer for each question</li><li>You need 70% to pass</li><li>You can go back and change an answer before you submit</li><li>If you don&apos;t pass, you can take it again</li></ul>
      </div>
      <div className="assessment-footer is-end"><button className="primary-action" type="button" onClick={start}>{lastScore !== null ? 'Retake assessment' : 'Start assessment'}</button></div>
    </> : screen === 'question' && question ? <>
      <div className="assessment-panel-body" key={current}>
        <div className="assessment-progress-heading"><span>Question {current + 1} of {questions.length}</span><span>{Math.round((current + 1) / questions.length * 100)}%</span></div>
        <div className="assessment-progress-track" role="progressbar" aria-label="Assessment progress" aria-valuemin={0} aria-valuemax={questions.length} aria-valuenow={current + 1}><span style={{ width: `${(current + 1) / questions.length * 100}%` }} /></div>
        <fieldset className="assessment-choices"><legend>{question.question}</legend>{question.scenario && <p className="assessment-scenario">{question.scenario}</p>}
          {question.options.map((option, index) => <label key={option} className={`assessment-option ${answers[current] === index ? 'is-selected' : ''}`}><input type="radio" name={`question-${current}`} checked={answers[current] === index} onChange={() => setAnswers(previous => previous.map((value, i) => i === current ? index : value))} /><span className="assessment-option-letter" aria-hidden="true">{String.fromCharCode(65 + index)}</span><span>{option}</span></label>)}
        </fieldset>
      </div>
      <div className="assessment-footer"><button type="button" className="assessment-secondary" onClick={() => setCurrent(current - 1)} disabled={current === 0}>Back</button><button type="button" className="primary-action" onClick={next} disabled={answers[current] === undefined}>{current === questions.length - 1 ? 'Submit' : 'Next'}</button></div>
    </> : <div className="assessment-panel-body assessment-result" aria-live="polite">
      <span className={`assessment-result-icon ${passed ? 'is-passed' : ''}`}>{passed ? <Check size={24} aria-hidden="true" /> : <RotateCcw size={24} aria-hidden="true" />}</span>
      <div><h2>{passed ? 'You passed' : 'You didn’t pass this time'}</h2><p>You scored {score}% ({correct} of {questions.length} correct). {passed ? 'This course is now complete.' : 'You need 70% to pass.'}</p></div>
      <div className="assessment-result-actions">{passed ? <Link className="primary-action" href="/courses">Back to My courses</Link> : <><button type="button" className="primary-action" onClick={start}>Retake assessment</button><button type="button" className="assessment-secondary" onClick={onReview}>Review the videos</button></>}</div>
    </div>}
  </section>
}
