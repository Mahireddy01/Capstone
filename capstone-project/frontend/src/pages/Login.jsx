import { useState } from 'react'
import { Navigate } from 'react-router'
import { useAuth } from '../auth.jsx'

export default function Login() {
  const { user, login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  if (user) return <Navigate to="/" replace />

  const submit = async (e) => {
    e.preventDefault()
    if (!email || !password) return setError('Enter your email and password')
    setBusy(true)
    try {
      await login(email, password)
    } catch (err) {
      setError(err.message)
      setBusy(false)
    }
  }

  return (
    <form className="card form" onSubmit={submit} noValidate>
      <h2>Welcome back</h2>
      <label>Email<input type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
      <label>Password<input type={show ? 'text' : 'password'} autoComplete="current-password" value={password}
        onChange={(e) => setPassword(e.target.value)} /></label>
      <label className="inline"><input type="checkbox" checked={show} onChange={() => setShow(!show)} /> Show password</label>
      <button disabled={busy}>{busy ? 'Signing in...' : 'Log in'}</button>
      <p className="error">{error}</p>
    </form>
  )
}
