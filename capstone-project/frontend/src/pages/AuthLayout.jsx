import { Link, useLocation } from 'react-router'
import { Icon } from '../ui.jsx'

export default function AuthLayout({ children }) {
  const { pathname } = useLocation()
  return (
    <div className="auth">
      <section className="hero">
        <div className="brand"><span className="logo">E</span><span>ExamSphere</span></div>
        <h1>Online examinations,<br />scored in seconds.</h1>
        <p>Create courses, run timed exams and follow every result in one place.</p>
        <ul>
          <li><Icon name="clock" /> Timed exams with automatic submission</li>
          <li><Icon name="chart" /> Instant scores and performance charts</li>
          <li><Icon name="trophy" /> Leaderboard and printable certificates</li>
          <li><Icon name="bell" /> Live notifications</li>
        </ul>
      </section>
      <section className="auth-form">
        <div>
          {children}
          <p className="switch">
            {pathname === '/login'
              ? <>New student? <Link to="/register">Create an account</Link></>
              : <>Already registered? <Link to="/login">Log in</Link></>}
          </p>
        </div>
      </section>
    </div>
  )
}
