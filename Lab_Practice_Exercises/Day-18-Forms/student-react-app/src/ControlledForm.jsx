import { useState } from 'react'
import Field from './Field.jsx'
import Submitted from './Submitted.jsx'
import { emptyForm, validate } from './validate.js'

function ControlledForm() {
  const [values, setValues] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(null)

  const change = (e) => setValues({ ...values, [e.target.name]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    setSubmitted(Object.keys(found).length === 0 ? values : null)
  }

  return (
    <section>
      <h2>Controlled form</h2>
      <form onSubmit={submit} noValidate>
        <Field label="Student Name" error={errors.name}>
          <input name="name" value={values.name} onChange={change} />
        </Field>
        <Field label="Roll Number" error={errors.roll}>
          <input name="roll" value={values.roll} onChange={change} />
        </Field>
        <Field label="Email" error={errors.email}>
          <input name="email" type="email" value={values.email} onChange={change} />
        </Field>
        <Field label="Department" error={errors.department}>
          <select name="department" value={values.department} onChange={change}>
            <option value="">Select</option>
            <option>CSE</option>
            <option>ECE</option>
            <option>IT</option>
          </select>
        </Field>
        <Field label="Gender" error={errors.gender}>
          <select name="gender" value={values.gender} onChange={change}>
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

export default ControlledForm
