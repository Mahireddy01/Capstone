import { useState } from 'react'
import { api } from '../api.js'
import { useAuth } from '../auth.jsx'
import { useLoad } from '../useLoad.js'
import { toCsv } from '../csv.js'
import { Avatar, Empty, Modal, percentOf, useToast } from '../ui.jsx'

function download(rows) {
  const csv = toCsv([['Student', 'Exam', 'Score', 'Total', 'Percent', 'Result'],
    ...rows.map((r) => [r.studentName, r.examTitle, r.score, r.total, percentOf(r), r.passed ? 'Pass' : 'Fail'])])
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }))
  const link = document.createElement('a')
  link.href = url
  link.download = 'results.csv'
  link.click()
  URL.revokeObjectURL(url)
}

function Certificate({ row, onClose }) {
  return (
    <Modal title="Certificate" onClose={onClose}>
      <div className="certificate">
        <span className="logo">E</span>
        <h2>Certificate of Achievement</h2>
        <p>This certifies that</p>
        <h1>{row.studentName}</h1>
        <p>passed <strong>{row.examTitle}</strong> with a score of <strong>{percentOf(row)}%</strong></p>
        <small>{row.submittedAt ? new Date(row.submittedAt).toLocaleDateString() : ''} - ExamSphere, a student project</small>
      </div>
      <div className="row no-print">
        <button className="outline" onClick={onClose}>Close</button>
        <button onClick={() => window.print()}>Print or save as PDF</button>
      </div>
    </Modal>
  )
}

function EditScore({ row, onClose, onSaved }) {
  const [value, setValue] = useState(String(row.score))
  const [error, setError] = useState('')
  const toast = useToast()

  const submit = async (e) => {
    e.preventDefault()
    if (!/^\d+$/.test(value) || Number(value) > row.total) return setError(`Enter a whole number from 0 to ${row.total}`)
    try {
      await api(`/marks/results/${row.id}`, 'PUT', { score: Number(value) })
      toast('Score updated')
      onSaved()
      onClose()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <Modal title={`Edit score: ${row.studentName}`} onClose={onClose}>
      <form className="form" onSubmit={submit}>
        <label>Score out of {row.total}<input value={value} onChange={(e) => setValue(e.target.value)} /></label>
        <button>Save</button>
        <p className="error">{error}</p>
      </form>
    </Modal>
  )
}

export default function Marks() {
  const { user } = useAuth()
  const { data, error, loading, reload } = useLoad('/marks/results')
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const [editing, setEditing] = useState(null)
  const [certificate, setCertificate] = useState(null)
  const student = user.role === 'STUDENT'

  const words = search.trim().toLowerCase()
  const shown = data.filter((r) => `${r.studentName} ${r.examTitle}`.toLowerCase().includes(words)
    && (filter === 'all' || (filter === 'pass') === r.passed))

  return (
    <>
      <div className="row page-head">
        <h1>{student ? 'My results' : 'Marks management'}</h1>
        <div className="row">
          <input type="search" placeholder="Search" aria-label="Search results" value={search}
            onChange={(e) => setSearch(e.target.value)} />
          <select aria-label="Filter by result" value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All</option><option value="pass">Passed</option><option value="fail">Failed</option>
          </select>
          <button className="outline" disabled={shown.length === 0} onClick={() => download(shown)}>Export CSV</button>
        </div>
      </div>
      <p className="error">{error}</p>
      <div className="card scroll">
        {loading && <p>Loading...</p>}
        <table>
          <thead><tr><th>Student</th><th>Exam</th><th>Score</th><th>Result</th><th></th></tr></thead>
          <tbody>
            {shown.map((r) => (
              <tr key={r.id}>
                <td><span className="who"><Avatar name={r.studentName} /> {r.studentName}</span></td>
                <td>{r.examTitle}</td>
                <td>
                  {r.score}/{r.total}
                  <div className="progress thin"><div style={{ width: `${percentOf(r)}%` }} /></div>
                </td>
                <td><span className={r.passed ? 'badge good' : 'badge bad'}>{r.passed ? 'Pass' : 'Fail'}</span></td>
                <td>
                  {!student && <button className="small" onClick={() => setEditing(r)}>Edit score</button>}
                  {student && r.passed && <button className="small" onClick={() => setCertificate(r)}>Certificate</button>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!loading && shown.length === 0 && <Empty icon="chart">No results to show.</Empty>}
      </div>
      {editing && <EditScore row={editing} onClose={() => setEditing(null)} onSaved={reload} />}
      {certificate && <Certificate row={certificate} onClose={() => setCertificate(null)} />}
    </>
  )
}
