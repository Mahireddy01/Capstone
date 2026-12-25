function Submitted({ data }) {
  if (!data) return null
  return (
    <div>
      <h3>Submitted details</h3>
      <p>Name: {data.name}</p>
      <p>Roll number: {data.roll}</p>
      <p>Email: {data.email}</p>
      <p>Department: {data.department}</p>
      <p>Gender: {data.gender}</p>
    </div>
  )
}

export default Submitted
