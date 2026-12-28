import { useState } from 'react'

function EventsDemo() {
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setMessage(`Submitted: ${name}`)
  }

  return (
    <section>
      <h2>Events</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Student name" value={name} onChange={(e) => setName(e.target.value)} />
        <button type="submit">Submit</button>
        <button type="button" onClick={() => setMessage('Button clicked')}>Click me</button>
      </form>
      <p>{message}</p>
    </section>
  )
}

export default EventsDemo
