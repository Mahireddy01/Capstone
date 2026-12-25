import Welcome from './Welcome.jsx'

const student = { id: 1, name: 'Asha', department: 'CSE', email: 'asha@example.com' }

function App() {
  return <Welcome student={student} />
}

export default App
