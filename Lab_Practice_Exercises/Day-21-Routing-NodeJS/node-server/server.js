const http = require('http')

const students = [
  { id: 1, name: 'Mahi', department: 'CSE' },
  { id: 2, name: 'Ravi', department: 'ECE' },
]

const server = http.createServer((req, res) => {
  const found = req.url === '/students'
  res.writeHead(found ? 200 : 404, { 'Content-Type': 'application/json' })
  res.end(JSON.stringify(found ? students : { message: 'Not found' }))
})

server.listen(3000, () => console.log('Server running at http://localhost:3000/students'))
