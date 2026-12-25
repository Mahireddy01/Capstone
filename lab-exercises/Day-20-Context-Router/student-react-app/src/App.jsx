import { BrowserRouter, Link, Route, Routes } from 'react-router'
import { AuthProvider } from './AuthContext.jsx'
import ProtectedRoute from './ProtectedRoute.jsx'
import Login from './Login.jsx'
import StudentDashboard from './StudentDashboard.jsx'
import { Home, Courses, About } from './Pages.jsx'

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <nav style={{ display: 'flex', gap: 16, justifyContent: 'center' }}>
          <Link to="/">Home</Link>
          <Link to="/student">Student</Link>
          <Link to="/courses">Courses</Link>
          <Link to="/about">About</Link>
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route path="/student" element={<ProtectedRoute><StudentDashboard /></ProtectedRoute>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
