function StudentList({ students }) {
  return (
    <section>
      <h2>Students</h2>
      <ul>{students.map((s) => <li key={s}>{s}</li>)}</ul>
    </section>
  )
}

export default StudentList
