import { useState } from 'react'
import StudentCard from './StudentCard.jsx'

const students = [
  { id: 1, name: 'Mahi', department: 'CSE', marks: 82 },
  { id: 2, name: 'Ravi', department: 'ECE', marks: 74 },
  { id: 3, name: 'Kiran', department: 'CSE', marks: 91 },
  { id: 4, name: 'Priya', department: 'IT', marks: 67 },
]

function StudentSearch() {
  const [query, setQuery] = useState('')
  const matches = students.filter((s) => s.name.toLowerCase().includes(query.toLowerCase()))

  return (
    <section>
      <h2>Student Search</h2>
      <input placeholder="Search by name" value={query} onChange={(e) => setQuery(e.target.value)} />
      {matches.map((s) => (
        <StudentCard key={s.id} id={s.id} name={s.name} department={s.department} marks={s.marks} />
      ))}
      {matches.length === 0 && <p>No students found.</p>}
    </section>
  )
}

export default StudentSearch
