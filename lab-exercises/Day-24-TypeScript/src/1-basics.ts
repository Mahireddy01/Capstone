// Variables and data types
const course: string = 'TypeScript'
let day: number = 24
const active: boolean = true
console.log(course, day, active)

// Arrays
const marks: number[] = [82, 74, 91, 35]

// Function
function average(values: number[]): number {
  return values.reduce((sum, v) => sum + v, 0) / values.length
}
console.log('Average:', average(marks).toFixed(2))

// Loops and conditions
for (const mark of marks) {
  if (mark >= 40) console.log(mark, 'Pass')
  else console.log(mark, 'Fail')
}
