import { useState } from 'react'
import { api } from '../api.js'
import { useAuth } from '../auth.jsx'
import { useLoad } from '../useLoad.js'
import { Empty, Modal, useToast } from '../ui.jsx'
import Exams from './Exams.jsx'

function NewCourse({ onCreated, onClose }) {
  const faculty = useLoad('/students?role=FACULTY')
  const [form, setForm] = useState({ code: '', title: '', facultyId: '' })
  const [error, setError] = useState('')
  const toast = useToast()

  const submit = async (e) => {
    e.preventDefault()
    const owner = faculty.data.find((f) => f.id === Number(form.facultyId))
    if (!form.code.trim() || !form.title.trim() || !owner) return setError('Fill in code, title and faculty')
    try {
      await api('/courses', 'POST', { ...form, facultyId: owner.id, facultyName: owner.name })
      toast('Course created')
      onCreated()
      onClose()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <Modal title="New course" onClose={onClose}>
      <form className="form" onSubmit={submit}>
        <label>Code<input value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} /></label>
        <label>Title<input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></label>
        <label>Faculty
          <select value={form.facultyId} onChange={(e) => setForm({ ...form, facultyId: e.target.value })}>
            <option value="">Select faculty</option>
            {faculty.data.map((f) => <option key={f.id} value={f.id}>{f.name}</option>)}
          </select>
        </label>
        <button>Add course</button>
        <p className="error">{error || faculty.error}</p>
      </form>
    </Modal>
  )
}

export default function Courses() {
  const { user } = useAuth()
  const { data, error, loading, reload } = useLoad('/courses')
  const [open, setOpen] = useState(null)
  const [adding, setAdding] = useState(false)
  const [search, setSearch] = useState('')
  const toast = useToast()

  const act = async (path, method, done) => {
    try {
      await api(path, method)
      toast(done)
      reload()
    } catch (err) {
      toast(err.message, false)
    }
  }

  const words = search.trim().toLowerCase()
  const shown = data.filter((c) => `${c.code} ${c.title} ${c.facultyName}`.toLowerCase().includes(words))
  const selected = data.find((c) => c.id === open)

  return (
    <>
      <div className="row page-head">
        <h1>Courses</h1>
        <div className="row">
          <input type="search" placeholder="Search courses" aria-label="Search courses" value={search}
            onChange={(e) => setSearch(e.target.value)} />
          {user.role === 'ADMIN' && <button onClick={() => setAdding(true)}>+ New course</button>}
        </div>
      </div>
      {adding && <NewCourse onCreated={reload} onClose={() => setAdding(false)} />}
      {loading && <p>Loading...</p>}
      <p className="error">{error}</p>

      <div className="grid cards">
        {shown.map((c) => {
          const canManage = user.role === 'ADMIN' || c.facultyId === user.id
          const canView = user.role === 'STUDENT' ? c.enrolled : canManage
          return (
            <article className={`card course ${open === c.id ? 'selected' : ''}`} key={c.id}>
              <div className="cover" style={{ '--h': (c.id * 67) % 360 }}>
                <span>{c.code}</span>
                {c.enrolled && <span className="pill">Enrolled</span>}
              </div>
              <h3>{c.title}</h3>
              <p className="muted">Faculty: {c.facultyName}</p>
              <div className="row">
                {user.role === 'STUDENT' && !c.enrolled && (
                  <button onClick={() => act(`/courses/${c.id}/enroll`, 'POST', `Enrolled in ${c.title}`)}>Enroll</button>
                )}
                {canView && <button onClick={() => setOpen(open === c.id ? null : c.id)}>{open === c.id ? 'Hide exams' : 'View exams'}</button>}
                {user.role === 'ADMIN' && (
                  <button className="danger" onClick={() => window.confirm(`Delete ${c.title}?`)
                    && act(`/courses/${c.id}`, 'DELETE', 'Course deleted')}>Delete</button>
                )}
              </div>
            </article>
          )
        })}
      </div>
      {!loading && shown.length === 0 && <Empty icon="book">No courses found.</Empty>}
      {selected && (
        <section className="card">
          <h2>{selected.title}: exams</h2>
          <Exams key={selected.id} courseId={selected.id} />
        </section>
      )}
    </>
  )
}
