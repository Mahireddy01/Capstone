import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useAuth } from './AuthContext.jsx'

function Login() {
  const [name, setName] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const submit = (e) => {
    e.preventDefault()
    if (!name.trim()) return
    login(name.trim())
    navigate('/student')
  }

  return (
    <form onSubmit={submit}>
      <h2>Login (demo only, no password)</h2>
      <input placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
      <button type="submit">Login</button>
    </form>
  )
}

export default Login
