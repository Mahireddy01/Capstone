import { useState } from 'react'

function MarksCalculator() {
  const [marks, setMarks] = useState(['', '', ''])

  const update = (index, value) =>
    setMarks(marks.map((mark, i) => (i === index ? value : mark)))

  const valid = marks.every((m) => m !== '' && Number(m) >= 0 && Number(m) <= 100)
  const total = marks.reduce((sum, m) => sum + Number(m), 0)
  const average = total / marks.length
  const passed = marks.every((m) => Number(m) >= 40)

  return (
    <section>
      <h2>Marks Calculator</h2>
      {marks.map((mark, i) => (
        <input key={i} type="number" min="0" max="100" placeholder={`Subject ${i + 1}`}
          value={mark} onChange={(e) => update(i, e.target.value)} />
      ))}
      {valid ? (
        <p>Total: {total} | Average: {average.toFixed(2)} | Result: {passed ? 'Pass' : 'Fail'}</p>
      ) : (
        <p>Enter marks from 0 to 100 for all subjects.</p>
      )}
    </section>
  )
}

export default MarksCalculator
