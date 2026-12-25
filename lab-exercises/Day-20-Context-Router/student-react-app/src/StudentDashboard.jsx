import { useAuth } from './AuthContext.jsx'

function StudentDashboard() {
  const { user, logout } = useAuth()

  return (
    <>
      <h2>Student Dashboard</h2>
      <p>Welcome, {user.name}</p>
      <button onClick={logout}>Logout</button>
    </>
  )
}

export default StudentDashboard
