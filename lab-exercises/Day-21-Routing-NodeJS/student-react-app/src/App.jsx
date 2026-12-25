import { BrowserRouter, Link, Route, Routes } from 'react-router'
import Students from './Students.jsx'
import StudentProfile from './StudentProfile.jsx'

function App() {
  return (
    <BrowserRouter>
      <nav style={{ display: 'flex', gap: 16, justifyContent: 'center' }}>
        <Link to="/">Home</Link>
        <Link to="/students">Students</Link>
      </nav>
      <Routes>
        <Route path="/" element={<h2>Home</h2>} />
        <Route path="/students" element={<Students />}>
          <Route path=":id" element={<StudentProfile />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
