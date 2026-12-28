import { useNavigate, useParams } from 'react-router'
import { students } from './data.js'

function StudentProfile() {
  const { id } = useParams()
  const navigate = useNavigate()
  const student = students.find((s) => s.id === Number(id))

  return (
    <section>
      {student ? (
        <p>ID: {student.id} | Name: {student.name} | Department: {student.department}</p>
      ) : (
        <p>Student not found</p>
      )}
      <button onClick={() => navigate('/students')}>Close</button>
    </section>
  )
}

export default StudentProfile
