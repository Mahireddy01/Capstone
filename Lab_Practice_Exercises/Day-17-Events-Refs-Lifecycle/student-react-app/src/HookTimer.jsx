import { useEffect, useState } from 'react'

function HookTimer() {
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    console.log('Hook: mounted')
    const timer = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => {
      console.log('Hook: will unmount')
      clearInterval(timer)
    }
  }, [])

  useEffect(() => {
    console.log('Hook: seconds changed', seconds)
  }, [seconds])

  return <p>Hook timer: {seconds}s</p>
}

export default HookTimer
