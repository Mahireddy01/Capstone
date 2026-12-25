import StudentList from './StudentList.jsx'
import CourseList from './CourseList.jsx'
import MouseTracker from './MouseTracker.jsx'
import withLogger from './withLogger.jsx'

const LoggedStudentList = withLogger(StudentList)
const LoggedCourseList = withLogger(CourseList)

function App() {
  return (
    <>
      <LoggedStudentList students={['Mahi', 'Ravi', 'Kiran']} />
      <LoggedCourseList courses={['Java', 'Spring Boot', 'React']} />
      <h2>Render props</h2>
      <MouseTracker render={({ x, y }) => <p>Mouse position: {x}, {y}</p>} />
    </>
  )
}

export default App
