function StudentCard({ student }) {
  return (
    <div style={{ border: '1px solid #999', borderRadius: 8, padding: 12, margin: 8 }}>
      <h3>{student.name}</h3>
      <p>ID: {student.id}</p>
      <p>Department: {student.department}</p>
      <p>Marks: {student.marks}</p>
    </div>
  )
}

export default StudentCard
