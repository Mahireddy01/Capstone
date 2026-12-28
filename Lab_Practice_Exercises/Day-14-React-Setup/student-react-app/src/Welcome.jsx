function Welcome({ student }) {
  return (
    <section>
      <h1>Welcome, {student.name}</h1>
      <p>Student ID: {student.id}</p>
      <p>Department: {student.department}</p>
      <p>Email: {student.email}</p>
    </section>
  )
}

export default Welcome
