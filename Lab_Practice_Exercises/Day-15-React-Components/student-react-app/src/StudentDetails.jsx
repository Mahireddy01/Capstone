function StudentDetails({ student }) {
  return (
    <section>
      <h2>Student Details</h2>
      <p><strong>{student.name}</strong> studies {student.department}.</p>
      <p>Email: {student.email}</p>
      <p>Result: {student.marks >= 40 ? 'Pass' : 'Fail'}</p>
    </section>
  )
}

export default StudentDetails
