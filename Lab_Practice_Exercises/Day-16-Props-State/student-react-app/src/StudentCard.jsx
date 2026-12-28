function StudentCard({ id, name, department, marks }) {
  return (
    <div style={{ border: '1px solid #999', borderRadius: 8, padding: 12, margin: 8 }}>
      <h3>{name}</h3>
      <p>ID: {id}</p>
      <p>Department: {department}</p>
      <p>Marks: {marks}</p>
    </div>
  )
}

export default StudentCard
