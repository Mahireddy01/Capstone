import { useState } from 'react'
import Field from './Field.jsx'
import Submitted from './Submitted.jsx'
import { emptyForm, validate } from './validate.js'

function UncontrolledForm() {
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(null)

  const submit = (e) => {
    e.preventDefault()
    const values = { ...emptyForm, ...Object.fromEntries(new FormData(e.target)) }
    const found = validate(values)
    setErrors(found)
    setSubmitted(Object.keys(found).length === 0 ? values : null)
  }

  return (
    <section>
      <h2>Uncontrolled form</h2>
      <form onSubmit={submit} noValidate>
        <Field label="Student Name" error={errors.name}><input name="name" defaultValue="" /></Field>
        <Field label="Roll Number" error={errors.roll}><input name="roll" defaultValue="" /></Field>
        <Field label="Email" error={errors.email}><input name="email" type="email" /></Field>
        <Field label="Department" error={errors.department}>
          <select name="department" defaultValue="">
            <option value="">Select</option>
            <option>CSE</option>
            <option>ECE</option>
            <option>IT</option>
          </select>
        </Field>
        <Field label="Gender" error={errors.gender}>
          <select name="gender" defaultValue="">
            <option value="">Select</option>
            <option>Female</option>
            <option>Male</option>
            <option>Other</option>
          </select>
        </Field>
        <button type="submit">Register</button>
      </form>
      <Submitted data={submitted} />
    </section>
  )
}

export default UncontrolledForm
