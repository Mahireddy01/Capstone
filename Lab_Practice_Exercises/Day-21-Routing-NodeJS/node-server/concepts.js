const fs = require('fs')

// Buffer: raw bytes in memory
const buffer = Buffer.from('Mahi')
console.log('Buffer:', buffer, '->', buffer.toString())

// File system: write and read a file
fs.writeFileSync('students.txt', 'Mahi\nRavi\nKiran\n')
console.log('File content:', fs.readFileSync('students.txt', 'utf8'))

// Stream: read a file in chunks
fs.createReadStream('students.txt', { encoding: 'utf8', highWaterMark: 5 })
  .on('data', (chunk) => console.log('Chunk:', JSON.stringify(chunk)))
  .on('end', () => console.log('Stream finished'))
