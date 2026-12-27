import { useEffect, useState } from 'react'
import { BrowserRouter, Navigate, NavLink, Route, Routes, useLocation } from 'react-router'
import { AuthProvider, useAuth } from './auth.jsx'
import { Avatar, Icon, ToastProvider } from './ui.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import AuthLayout from './pages/AuthLayout.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Courses from './pages/Courses.jsx'
import TakeExam from './pages/TakeExam.jsx'
import Marks from './pages/Marks.jsx'
import Users from './pages/Users.jsx'
import Leaderboard from './pages/Leaderboard.jsx'

// Hiding pages is for convenience; the backend enforces the roles.
function Protected({ roles, children }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />
  return children
}

function useTheme() {
  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem('theme') === 'dark' } catch { return false }
  })
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    try { localStorage.setItem('theme', dark ? 'dark' : 'light') } catch { /* storage blocked */ }
  }, [dark])
  return [dark, () => setDark((d) => !d)]
}

function Shell() {
  const { user, logout } = useAuth()
  const [dark, toggle] = useTheme()
  const { pathname } = useLocation()

  const themeButton = (
    <button className="ghost" onClick={toggle}><Icon name="moon" /> <span>{dark ? 'Light mode' : 'Dark mode'}</span></button>
  )

  const routes = (
    <Routes>
      <Route path="/login" element={<AuthLayout><Login /></AuthLayout>} />
      <Route path="/register" element={<AuthLayout><Register /></AuthLayout>} />
      <Route path="/" element={<Protected><Dashboard /></Protected>} />
      <Route path="/courses" element={<Protected><Courses /></Protected>} />
      <Route path="/exam/:id" element={<Protected roles={['STUDENT']}><TakeExam /></Protected>} />
      <Route path="/marks" element={<Protected><Marks /></Protected>} />
      <Route path="/leaderboard" element={<Protected><Leaderboard /></Protected>} />
      <Route path="/users" element={<Protected roles={['ADMIN']}><Users /></Protected>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )

  if (!user) return routes

  const link = (to, icon, label) => (
    <NavLink to={to} end={to === '/'}><Icon name={icon} /> <span>{label}</span></NavLink>
  )

  return (
    <div className={pathname.startsWith('/exam/') ? 'shell focus' : 'shell'}>
      <aside>
        <div className="brand"><span className="logo">E</span><span>ExamSphere</span></div>
        <nav>
          {link('/', 'home', 'Dashboard')}
          {link('/courses', 'book', 'Courses')}
          {link('/marks', 'chart', user.role === 'STUDENT' ? 'My results' : 'Marks')}
          {link('/leaderboard', 'trophy', 'Leaderboard')}
          {user.role === 'ADMIN' && link('/users', 'users', 'Users')}
        </nav>
        <div className="side-bottom">
          {themeButton}
          <div className="me"><Avatar name={user.name} /><div><strong>{user.name}</strong><small>{user.role}</small></div></div>
          <button className="ghost" onClick={logout}><Icon name="logout" /> <span>Logout</span></button>
        </div>
      </aside>
      <main key={pathname}>{routes}</main>
    </div>
  )
}

export default function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <BrowserRouter>
          <Shell />
        </BrowserRouter>
      </AuthProvider>
    </ToastProvider>
  )
}
