import { useState } from 'react'
import { validateUser } from '../validate.js'

const empty = { name: '', email: '', password: '' }

export default function UserForm({ title, onSave }) {
  const [form, setForm] = useState(empty)
  const [message, setMessage] = useState({ text: '', ok: false })

  const submit = async (e) => {
    e.preventDefault()
    const problem = validateUser(form)
    if (problem) return setMessage({ text: problem, ok: false })
    try {
      await onSave(form)
      setForm(empty)
      setMessage({ text: 'Account created', ok: true })
    } catch (err) {
      setMessage({ text: err.message, ok: false })
    }
  }

  const field = (name, label, type = 'text') => (
    <label>{label}
      <input type={type} autoComplete={type === 'password' ? 'new-password' : 'off'} value={form[name]}
        onChange={(e) => setForm({ ...form, [name]: e.target.value })} />
    </label>
  )

  return (
    <form className="card form" onSubmit={submit} noValidate>
      <h2>{title}</h2>
      {field('name', 'Full name')}
      {field('email', 'Email', 'email')}
      {field('password', 'Password (8 or more characters)', 'password')}
      <button>Create account</button>
      <p className={message.ok ? 'ok' : 'error'}>{message.text}</p>
    </form>
  )
}
