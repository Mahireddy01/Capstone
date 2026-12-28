import { useEffect, useState } from 'react'
import { api } from './api.js'

const empty = { studentName: '', department: '', email: '', marks: '' }

function App() {
  const [students, setStudents] = useState([])
  const [form, setForm] = useState(empty)
  const [editingId, setEditingId] = useState(null)
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const run = async (action) => {
    setLoading(true)
    setError('')
    try {
      await action()
      setStudents(await api('/students'))
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { run(async () => {}) }, [])

  const reset = () => { setForm(empty); setEditingId(null) }

  const submit = (e) => {
    e.preventDefault()
    const body = { ...form, marks: form.marks === '' ? null : Number(form.marks) }
    run(async () => {
      if (editingId) await api(`/students/${editingId}`, 'PUT', body)
      else await api('/students', 'POST', body)
      reset()
    })
  }

  const edit = (s) => {
    setEditingId(s.studentId)
    setForm({ studentName: s.studentName, department: s.department ?? '', email: s.email, marks: s.marks })
  }

  const remove = (id) => {
    if (window.confirm('Delete this student?')) run(() => api(`/students/${id}`, 'DELETE'))
  }

  const shown = students.filter((s) =>
    `${s.studentName} ${s.department}`.toLowerCase().includes(query.toLowerCase()))

  const field = (name, label, type = 'text') => (
    <input type={type} placeholder={label} value={form[name]}
      onChange={(e) => setForm({ ...form, [name]: e.target.value })} />
  )

  return (
    <main>
      <h1>Student Management</h1>
      <form onSubmit={submit} noValidate>
        {field('studentName', 'Name')}
        {field('department', 'Department')}
        {field('email', 'Email', 'email')}
        {field('marks', 'Marks', 'number')}
        <button type="submit" disabled={loading}>{editingId ? 'Update' : 'Register'}</button>
        {editingId && <button type="button" onClick={reset}>Cancel</button>}
      </form>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {loading && <p>Loading...</p>}
      <p><input placeholder="Search name or department" value={query}
        onChange={(e) => setQuery(e.target.value)} /></p>
      <table style={{ margin: 'auto', borderSpacing: 16 }}>
        <thead>
          <tr><th>ID</th><th>Name</th><th>Department</th><th>Email</th><th>Marks</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {shown.map((s) => (
            <tr key={s.studentId}>
              <td>{s.studentId}</td><td>{s.studentName}</td><td>{s.department}</td>
              <td>{s.email}</td><td>{s.marks}</td>
              <td>
                <button onClick={() => edit(s)}>Edit</button>
                <button onClick={() => remove(s.studentId)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {!loading && shown.length === 0 && <p>No students found.</p>}
    </main>
  )
}

export default App
