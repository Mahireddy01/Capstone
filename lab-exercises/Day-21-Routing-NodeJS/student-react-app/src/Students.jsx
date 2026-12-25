import { Link, Outlet } from 'react-router'
import { students } from './data.js'

function Students() {
  return (
    <>
      <h2>Students</h2>
      {students.map((s) => (
        <p key={s.id}><Link to={`/students/${s.id}`}>{s.name}</Link></p>
      ))}
      <Outlet />
    </>
  )
}

export default Students
