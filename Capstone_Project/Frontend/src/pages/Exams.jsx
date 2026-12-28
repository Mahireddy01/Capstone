import { useState } from 'react'
import { Link } from 'react-router'
import { api } from '../api.js'
import { useAuth } from '../auth.jsx'
import { useLoad } from '../useLoad.js'
import { Icon, useToast } from '../ui.jsx'

const blank = { text: '', optionA: '', optionB: '', optionC: '', optionD: '', correctOption: 'A', marks: 5 }

function Questions({ examId }) {
  const { data, error, reload } = useLoad(`/exams/${examId}/questions`)
  const [form, setForm] = useState(blank)
  const toast = useToast()

  const submit = async (e) => {
    e.preventDefault()
    try {
      await api(`/exams/${examId}/questions`, 'POST', { ...form, marks: Number(form.marks) })
      setForm(blank)
      toast('Question added')
      reload()
    } catch (err) {
      toast(err.message, false)
    }
  }

  const set = (name) => (e) => setForm({ ...form, [name]: e.target.value })

  return (
    <div className="questions">
      <p className="error">{error}</p>
      {data.map((q, i) => (
        <div className="question" key={q.id}>
          <strong>{i + 1}. {q.text}</strong> <span className="pill">{q.marks} marks</span>
          <div className="choices">
            {['A', 'B', 'C', 'D'].map((l) => (
              <span key={l} className={q.correctOption === l ? 'choice right' : 'choice'}>{l}. {q[`option${l}`]}</span>
            ))}
          </div>
        </div>
      ))}
      <form className="form" onSubmit={submit}>
        <h4>Add a question</h4>
        <label>Question<input value={form.text} onChange={set('text')} /></label>
        <p className="muted">Select the circle next to the correct answer.</p>
        {['A', 'B', 'C', 'D'].map((l) => (
          <div className="option-row" key={l}>
            <input type="radio" name={`correct-${examId}`} aria-label={`Option ${l} is correct`}
              checked={form.correctOption === l} onChange={() => setForm({ ...form, correctOption: l })} />
            <input placeholder={`Option ${l}`} aria-label={`Option ${l}`} value={form[`option${l}`]} onChange={set(`option${l}`)} />
          </div>
        ))}
        <label>Marks<input type="number" min="1" max="100" value={form.marks} onChange={set('marks')} /></label>
        <button>Add question</button>
      </form>
    </div>
  )
}

export default function Exams({ courseId }) {
  const { user } = useAuth()
  const { data, error, loading, reload } = useLoad(`/exams?courseId=${courseId}`)
  const [form, setForm] = useState({ title: '', durationMinutes: 10, passPercent: 40 })
  const [open, setOpen] = useState(null)
  const toast = useToast()

  const submit = async (e) => {
    e.preventDefault()
    try {
      await api('/exams', 'POST', {
        courseId,
        title: form.title,
        durationMinutes: Number(form.durationMinutes),
        passPercent: Number(form.passPercent),
      })
      setForm({ ...form, title: '' })
      toast('Exam created')
      reload()
    } catch (err) {
      toast(err.message, false)
    }
  }

  return (
    <div>
      {data.map((exam) => (
        <div key={exam.id}>
          <div className="exam-row">
            <div>
              <strong>{exam.title}</strong>
              <small><Icon name="clock" size={14} /> {exam.durationMinutes} min - pass mark {exam.passPercent}%</small>
            </div>
            {user.role === 'STUDENT'
              ? <Link className="button" to={`/exam/${exam.id}`}>Take exam</Link>
              : <button onClick={() => setOpen(open === exam.id ? null : exam.id)}>Questions</button>}
          </div>
          {open === exam.id && <Questions examId={exam.id} />}
        </div>
      ))}
      {!loading && data.length === 0 && <p className="muted">No exams yet.</p>}
      {user.role !== 'STUDENT' && (
        <form className="form new-exam" onSubmit={submit}>
          <label>New exam title<input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></label>
          <label>Minutes<input type="number" value={form.durationMinutes}
            onChange={(e) => setForm({ ...form, durationMinutes: e.target.value })} /></label>
          <label>Pass %<input type="number" value={form.passPercent}
            onChange={(e) => setForm({ ...form, passPercent: e.target.value })} /></label>
          <button>Add exam</button>
        </form>
      )}
      <p className="error">{error}</p>
    </div>
  )
}
