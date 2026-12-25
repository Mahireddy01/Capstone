import Header from './Header.jsx'
import Footer from './Footer.jsx'
import StudentList from './StudentList.jsx'
import StudentDetails from './StudentDetails.jsx'

const students = [
  { id: 1, name: 'Mahi', department: 'CSE', email: 'mahi@example.com', marks: 82 },
  { id: 2, name: 'Ravi', department: 'ECE', email: 'ravi@example.com', marks: 74 },
  { id: 3, name: 'Kiran', department: 'CSE', email: 'kiran@example.com', marks: 91 },
  { id: 4, name: 'Priya', department: 'IT', email: 'priya@example.com', marks: 67 },
  { id: 5, name: 'Arjun', department: 'MECH', email: 'arjun@example.com', marks: 35 },
]

function App() {
  return (
    <>
      <Header />
      <StudentDetails student={students[0]} />
      <StudentList students={students} />
      <Footer />
    </>
  )
}

export default App
