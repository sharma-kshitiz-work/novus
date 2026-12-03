'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, CheckCircle2, ClipboardList, RotateCcw } from 'lucide-react'
import type { AssessmentQuestion, Course } from '@/lib/courses'

type Screen = 'ready' | 'question' | 'result'

export function AssessmentPage({ course, slug, questions, preview }: { course: Course; slug: string; questions: AssessmentQuestion[]; preview?: string }) {
  const initialScreen: Screen = preview === 'passed' || preview === 'failed' ? 'result' : preview === 'in-progress' ? 'question' : 'ready'
  const [screen, setScreen] = useState<Screen>(initialScreen)
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState<(number | undefined)[]>(() => Array(questions.length).fill(undefined))
  const [result, setResult] = useState<number | null>(preview === 'passed' ? 80 : preview === 'failed' ? 60 : null)
  const courseStates = ['in-progress', 'overdue', 'not-started', 'assessment', 'retake', 'completed', 'video-ended', 'last-video-ended']
  const backState = preview && courseStates.includes(preview) ? `&state=${encodeURIComponent(preview)}` : ''
  const backHref = `/courses/${slug}?step=assessment${backState}`
  const passed = result !== null && result >= 70
  const question = questions[current]

  function start() {
    setAnswers(Array(questions.length).fill(undefined))
    setCurrent(0)
    setResult(null)
    setScreen('question')
  }

  function next() {
    if (answers[current] === undefined) return
    if (current < questions.length - 1) {
      setCurrent(current + 1)
    } else {
      setResult(Math.round(answers.filter((answer, index) => answer === questions[index].answer).length / questions.length * 100))
      setScreen('result')
    }
  }

  return <main className="assessment-page">
    <Link className="course-back assessment-back" href={backHref}><ArrowLeft size={16} aria-hidden="true" /> Back to course</Link>
    <header className="assessment-header">
      <span className="eyebrow">{course.title}</span>
      <h1>Assessment</h1>
      <p>Check what you learned in this course.</p>
    </header>
    <div className="assessment-preview-note"><strong>Preview only</strong><span>These are sample questions. Your answers and score will not be saved.</span></div>
    {questions.length === 0 ? <section className="assessment-card assessment-intro" aria-labelledby="assessment-empty-title">
      <span className="assessment-icon"><ClipboardList size={22} aria-hidden="true" /></span>
      <div><h2 id="assessment-empty-title">No sample questions yet</h2><p>Sample questions for this course are not available yet.</p></div>
      <Link className="primary-action" href={backHref}>Back to course</Link>
    </section> : screen === 'ready' ? <section className="assessment-card assessment-intro" aria-labelledby="assessment-ready-title">
      <span className="assessment-icon"><ClipboardList size={22} aria-hidden="true" /></span>
      <div><h2 id="assessment-ready-title">Ready to begin?</h2><p>Answer each question, then see your score. You can try again if you need to.</p></div>
      <div className="assessment-facts"><div><span>Questions</span><strong>{questions.length}</strong></div><div><span>Pass mark</span><strong>70%</strong></div><div><span>Attempts</span><strong>Try again anytime</strong></div></div>
      <button className="primary-action" type="button" onClick={start}>Start assessment <ArrowRight size={16} aria-hidden="true" /></button>
    </section> : screen === 'question' && question ? <section className="assessment-card assessment-question" aria-labelledby="assessment-question-title">
      <div className="assessment-progress-heading"><span>Question {current + 1} of {questions.length}</span><span>{Math.round((current + 1) / questions.length * 100)}%</span></div>
      <div className="course-progress-track" role="progressbar" aria-label="Assessment progress" aria-valuemin={0} aria-valuemax={questions.length} aria-valuenow={current + 1}><span style={{ width: `${(current + 1) / questions.length * 100}%` }} /></div>
      <fieldset className="assessment-choices"><legend id="assessment-question-title">{question.question}</legend><p>Choose one answer.</p>
        {question.options.map((option, index) => <label key={option} className={`assessment-option ${answers[current] === index ? 'is-selected' : ''}`}><input type="radio" name={`question-${current}`} checked={answers[current] === index} onChange={() => setAnswers(previous => previous.map((value, i) => i === current ? index : value))} /><span>{option}</span></label>)}
      </fieldset>
      <div className="assessment-actions"><button type="button" className="assessment-secondary" onClick={() => setCurrent(current - 1)} disabled={current === 0}><ArrowLeft size={16} aria-hidden="true" /> Previous</button><button type="button" className="primary-action" onClick={next} disabled={answers[current] === undefined}>{current === questions.length - 1 ? 'See results' : 'Next question'} <ArrowRight size={16} aria-hidden="true" /></button></div>
    </section> : <section className="assessment-card assessment-result" aria-labelledby="assessment-result-title" aria-live="polite">
      <span className={`assessment-result-icon ${passed ? 'is-passed' : ''}`}><CheckCircle2 size={24} aria-hidden="true" /></span>
      <div><span className="assessment-result-label">{passed ? 'Passed' : 'Retake needed'}</span><h2 id="assessment-result-title">{passed ? 'You passed the sample assessment' : 'You can try again'}</h2><p>{passed ? 'You reached the pass mark. Your course record has not changed.' : 'Pass mark is 70%. Review the videos, then try again.'}</p></div>
      <div className="assessment-score"><span>Your score</span><strong>{result}%</strong><span>Pass mark: 70%</span></div>
      <div className="assessment-result-actions">{!passed && <button type="button" className="primary-action" onClick={start}><RotateCcw size={16} aria-hidden="true" /> Try again</button>}<Link className={passed ? 'primary-action' : 'assessment-secondary'} href={backHref}>Back to course <ArrowRight size={16} aria-hidden="true" /></Link></div>
    </section>}
  </main>
}
