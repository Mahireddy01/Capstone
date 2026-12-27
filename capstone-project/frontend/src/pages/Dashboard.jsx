import { Link } from 'react-router'
import { useAuth } from '../auth.jsx'
import { useLoad } from '../useLoad.js'
import { Avatar, Bars, Empty, Icon, percentOf, Ring, Stat } from '../ui.jsx'

export default function Dashboard() {
  const { user } = useAuth()
  const courses = useLoad('/courses')
  const results = useLoad('/marks/results')
  const notifications = useLoad('/notifications')

  const student = user.role === 'STUDENT'
  const mine = courses.data.filter((c) =>
    student ? c.enrolled : user.role === 'FACULTY' ? c.facultyId === user.id : true)
  const rows = [...results.data].sort((a, b) => String(a.submittedAt).localeCompare(String(b.submittedAt)))
  const passed = rows.filter((r) => r.passed).length
  const average = rows.length ? Math.round(rows.reduce((sum, r) => sum + percentOf(r), 0) / rows.length) : 0
  const passRate = rows.length ? (passed * 100) / rows.length : 0
  const best = rows.length ? Math.max(...rows.map(percentOf)) : 0
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'

  return (
    <>
      <header className="banner">
        <div>
          <h1>{greeting}, {user.name}</h1>
          <p>{student ? 'Pick a course, take an exam and watch your progress grow.'
            : 'Here is how your students are doing.'}</p>
        </div>
        <Link className="button light" to="/courses">{student ? 'Browse courses' : 'Manage courses'}</Link>
      </header>
      <p className="error">{courses.error || results.error}</p>

      <section className="stats">
        <Stat tone="violet" icon="book" label={student ? 'Enrolled courses' : 'Courses'} value={mine.length} />
        <Stat tone="blue" icon="check" label={student ? 'Exams taken' : 'Submissions'} value={rows.length} />
        <Stat tone="green" icon="chart" label="Average score" value={`${average}%`} />
        <Stat tone="amber" icon="star" label="Best score" value={`${best}%`} />
      </section>

      <section className="grid two">
        <div className="card">
          <h3>{student ? 'Your recent scores' : 'Recent submissions'}</h3>
          {rows.length === 0 ? <Empty icon="chart">No results yet. Scores will appear here after an exam.</Empty>
            : <Bars items={rows.slice(-8).map((r) => ({
                key: r.id, value: percentOf(r), label: student ? r.examTitle : r.studentName }))} />}
        </div>
        <div className="card center">
          <h3>Pass rate</h3>
          <Ring percent={passRate} label="passed" size={170} color="var(--good)" />
          <p className="muted">{passed} passed, {rows.length - passed} failed</p>
        </div>
      </section>

      <section className="grid two">
        <div className="card">
          <div className="row">
            <h3><Icon name="bell" /> Notifications <span className="pill">{notifications.data.length}</span></h3>
            <button className="small" onClick={notifications.reload}>Refresh</button>
          </div>
          <p className="error">{notifications.error}</p>
          <ul className="feed">
            {notifications.data.slice(0, 6).map((n) => (
              <li key={n.id}>
                <span className="dot" />
                <div>{n.message}<small>{n.createdAt ? new Date(n.createdAt).toLocaleString() : ''}</small></div>
              </li>
            ))}
          </ul>
          {!notifications.loading && notifications.data.length === 0 && <Empty icon="bell">No notifications yet.</Empty>}
        </div>
        <div className="card">
          <h3>{student ? 'My courses' : 'Courses'}</h3>
          <ul className="feed">
            {mine.slice(0, 6).map((c) => (
              <li key={c.id}><Avatar name={c.code} /><div>{c.title}<small>{c.code} - {c.facultyName}</small></div></li>
            ))}
          </ul>
          {!courses.loading && mine.length === 0 && <Empty icon="book">No courses yet.</Empty>}
        </div>
      </section>
    </>
  )
}
