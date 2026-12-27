import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router'
import { api } from '../api.js'
import { Icon, Modal, percentOf, Ring } from '../ui.jsx'

const letters = ['A', 'B', 'C', 'D']

// Answers survive an accidental page refresh. Storage can be blocked, so every access is guarded.
const saved = {
  read(id) { try { return JSON.parse(sessionStorage.getItem(`attempt-${id}`)) || {} } catch { return {} } },
  write(id, value) { try { sessionStorage.setItem(`attempt-${id}`, JSON.stringify(value)) } catch { /* ignore */ } },
  clear(id) { try { sessionStorage.removeItem(`attempt-${id}`) } catch { /* ignore */ } },
}

export default function TakeExam() {
  const { id } = useParams()
  const [exam, setExam] = useState(null)
  const [answers, setAnswers] = useState({})
  const [flags, setFlags] = useState({})
  const [index, setIndex] = useState(0)
  const [left, setLeft] = useState(0)
  const [switches, setSwitches] = useState(0)
  const [confirming, setConfirming] = useState(false)
  const [busy, setBusy] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const answersRef = useRef(answers)
  answersRef.current = answers
  const running = exam !== null && result === null

  const start = async () => {
    try {
      const data = await api('/marks/attempts', 'POST', { examId: Number(id) })
      setAnswers(saved.read(data.attemptId))
      setExam({ ...data, endsAt: Date.now() + data.secondsLeft * 1000 })
      setLeft(data.secondsLeft)
      setError('')
    } catch (err) {
      setError(err.message)
    }
  }

  const submit = useCallback(async () => {
    setConfirming(false)
    setBusy(true)
    try {
      const outcome = await api(`/marks/attempts/${exam.attemptId}/submit`, 'POST', { answers: answersRef.current })
      saved.clear(exam.attemptId)
      setResult(outcome)
      setError('')
    } catch (err) {
      setError(`${err.message}. Your answers are still here; try Submit again.`)
    } finally {
      setBusy(false)
    }
  }, [exam])

  const choose = useCallback((questionId, letter) => {
    setAnswers((old) => {
      const next = { ...old, [questionId]: letter }
      saved.write(exam.attemptId, next)
      return next
    })
  }, [exam])

  useEffect(() => {
    if (!running) return
    const timer = setInterval(() => {
      const seconds = Math.max(0, Math.ceil((exam.endsAt - Date.now()) / 1000))
      setLeft(seconds)
      if (seconds === 0) {
        clearInterval(timer)
        submit()
      }
    }, 1000)
    return () => clearInterval(timer)
  }, [running, exam, submit])

  // Keys: A-D choose an option, arrow keys move. Leaving the tab is counted and shown.
  useEffect(() => {
    if (!running) return
    const onKey = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      const letter = e.key.toUpperCase()
      if (letters.includes(letter)) choose(exam.questions[index].id, letter)
      if (e.key === 'ArrowRight') setIndex((i) => Math.min(exam.questions.length - 1, i + 1))
      if (e.key === 'ArrowLeft') setIndex((i) => Math.max(0, i - 1))
    }
    const onHide = () => document.hidden && setSwitches((n) => n + 1)
    window.addEventListener('keydown', onKey)
    document.addEventListener('visibilitychange', onHide)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('visibilitychange', onHide)
    }
  }, [running, exam, index, choose])

  if (result) {
    const percent = percentOf(result)
    return (
      <div className="card center result">
        {result.passed && <div className="confetti" aria-hidden="true">
          {Array.from({ length: 40 }, (_, i) => <i key={i} style={{ '--x': (i * 37) % 100, '--d': (i % 10) / 8, '--h': (i * 47) % 360 }} />)}
        </div>}
        <h1>{result.passed ? 'Congratulations, you passed!' : 'Keep going, you can do it'}</h1>
        <p className="muted">{result.examTitle}</p>
        <Ring percent={percent} label="score" size={220} color={result.passed ? 'var(--good)' : 'var(--bad)'} />
        <h2>{result.score} / {result.total} marks</h2>
        <div className="row middle">
          <Link className="button" to="/marks">{result.passed ? 'Get certificate' : 'View results'}</Link>
          <Link className="button outline" to="/leaderboard">Leaderboard</Link>
        </div>
      </div>
    )
  }

  if (!exam) {
    return (
      <div className="card center intro">
        <h1>Ready to start?</h1>
        <ul className="rules">
          <li><Icon name="clock" /> The timer starts when you click Start and submits automatically.</li>
          <li><Icon name="check" /> You get one attempt.</li>
          <li><Icon name="flag" /> Flag questions to come back to them.</li>
          <li><Icon name="star" /> Keys A to D choose an answer; arrow keys move between questions.</li>
        </ul>
        <div className="row middle">
          <button className="big" onClick={start}>Start exam</button>
          <Link className="button outline" to="/courses">Back</Link>
        </div>
        <p className="error">{error}</p>
      </div>
    )
  }

  const total = exam.questions.length
  const question = exam.questions[index]
  const answered = exam.questions.filter((q) => answers[q.id]).length
  const clock = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`

  return (
    <>
      <div className="exam-head card">
        <div className="grow">
          <h2>{exam.title}</h2>
          <div className="progress"><div style={{ width: `${(answered * 100) / total}%` }} /></div>
          <small className="muted">{answered} of {total} answered</small>
        </div>
        <div className={left <= 60 ? 'timer urgent' : 'timer'}><Icon name="clock" /> {clock}</div>
      </div>
      {switches > 0 && <p className="warning">You left this tab {switches} time{switches > 1 ? 's' : ''} during the exam.</p>}

      <div className="exam-body">
        <div className="card">
          <div className="row">
            <span className="pill">Question {index + 1} of {total}</span>
            <span className="muted">{question.marks} marks</span>
          </div>
          <h2 className="prompt">{question.text}</h2>
          {letters.map((letter) => (
            <button key={letter} className={answers[question.id] === letter ? 'answer picked' : 'answer'}
              aria-pressed={answers[question.id] === letter} onClick={() => choose(question.id, letter)}>
              <span className="key">{letter}</span> {question[`option${letter}`]}
            </button>
          ))}
          <div className="row">
            <button className="outline" disabled={index === 0} onClick={() => setIndex(index - 1)}>Previous</button>
            <button className="outline" onClick={() => setFlags({ ...flags, [question.id]: !flags[question.id] })}>
              <Icon name="flag" size={16} /> {flags[question.id] ? 'Unflag' : 'Flag'}
            </button>
            <button disabled={index === total - 1} onClick={() => setIndex(index + 1)}>Next</button>
          </div>
        </div>
        <div className="card">
          <h3>Questions</h3>
          <div className="palette">
            {exam.questions.map((q, i) => (
              <button key={q.id} onClick={() => setIndex(i)}
                className={[answers[q.id] && 'done', flags[q.id] && 'flagged', i === index && 'current'].filter(Boolean).join(' ')}>
                {i + 1}
              </button>
            ))}
          </div>
          <p className="muted">Filled: answered. Amber: flagged.</p>
          <button className="big" disabled={busy} onClick={() => setConfirming(true)}>{busy ? 'Submitting...' : 'Submit exam'}</button>
          <p className="error">{error}</p>
        </div>
      </div>

      {confirming && (
        <Modal title="Submit your exam?" onClose={() => setConfirming(false)}>
          <p>{total - answered === 0 ? 'You answered every question.' : `${total - answered} question(s) are unanswered.`}</p>
          <div className="row">
            <button className="outline" onClick={() => setConfirming(false)}>Keep working</button>
            <button onClick={submit}>Submit now</button>
          </div>
        </Modal>
      )}
    </>
  )
}
