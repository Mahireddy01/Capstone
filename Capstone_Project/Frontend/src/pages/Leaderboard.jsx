import { useAuth } from '../auth.jsx'
import { useLoad } from '../useLoad.js'
import { Avatar, Empty } from '../ui.jsx'

export default function Leaderboard() {
  const { user } = useAuth()
  const { data, error, loading } = useLoad('/marks/leaderboard')
  // Shown as second, first, third so the winner stands in the middle.
  const podium = [1, 0, 2].filter((i) => data[i]).map((i) => ({ ...data[i], place: i + 1 }))

  return (
    <>
      <div className="page-head"><h1>Leaderboard</h1><p className="muted">Ranked by average score across exams.</p></div>
      <p className="error">{error}</p>
      {loading && <p>Loading...</p>}
      <div className="podium">
        {podium.map((p) => (
          <div key={p.studentId} className={`card place p${p.place}`}>
            <span className="medal">{p.place}</span>
            <Avatar name={p.name} />
            <strong>{p.name}</strong>
            <h2>{p.average}%</h2>
            <small className="muted">{p.exams} exam(s)</small>
          </div>
        ))}
      </div>
      {data.length > 0 && (
        <div className="card scroll">
          <table>
            <thead><tr><th>Rank</th><th>Student</th><th>Exams</th><th>Passed</th><th>Average</th></tr></thead>
            <tbody>
              {data.map((p, i) => (
                <tr key={p.studentId} className={p.studentId === user.id ? 'mine' : ''}>
                  <td>{i + 1}</td>
                  <td><span className="who"><Avatar name={p.name} /> {p.name}</span></td>
                  <td>{p.exams}</td>
                  <td>{p.passed}</td>
                  <td>{p.average}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {!loading && data.length === 0 && !error && <Empty icon="trophy">Take an exam to appear here.</Empty>}
    </>
  )
}
