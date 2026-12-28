import { useState } from 'react'
import EventsDemo from './EventsDemo.jsx'
import RefsDemo from './RefsDemo.jsx'
import ClassTimer from './ClassTimer.jsx'
import HookTimer from './HookTimer.jsx'

function App() {
  const [showTimers, setShowTimers] = useState(true)

  return (
    <>
      <EventsDemo />
      <RefsDemo />
      <section>
        <h2>Lifecycle</h2>
        <button onClick={() => setShowTimers(!showTimers)}>
          {showTimers ? 'Unmount timers' : 'Mount timers'}
        </button>
        {showTimers && <ClassTimer />}
        {showTimers && <HookTimer />}
      </section>
    </>
  )
}

export default App
