function CourseList({ courses }) {
  return (
    <section>
      <h2>Courses</h2>
      <ul>{courses.map((c) => <li key={c}>{c}</li>)}</ul>
    </section>
  )
}

export default CourseList
