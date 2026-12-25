import { useRef, useState } from 'react'

function RefsDemo() {
  const inputRef = useRef(null)
  const boxRef = useRef(null)
  const [value, setValue] = useState('')

  return (
    <section>
      <h2>Refs</h2>
      <input ref={inputRef} placeholder="Type something" />
      <button onClick={() => inputRef.current.focus()}>Focus input</button>
      <button onClick={() => setValue(inputRef.current.value)}>Read value</button>
      <button onClick={() => { boxRef.current.style.background = '#ffd966' }}>Highlight box</button>
      <div ref={boxRef} style={{ padding: 10, border: '1px solid #999', marginTop: 8 }}>
        Value read: {value}
      </div>
    </section>
  )
}

export default RefsDemo
