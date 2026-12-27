import { useState } from 'react'
import { api } from '../api.js'
import { useLoad } from '../useLoad.js'
import { Avatar, Empty, Modal } from '../ui.jsx'
import UserForm from './UserForm.jsx'

export default function Users() {
  const faculty = useLoad('/students?role=FACULTY')
  const students = useLoad('/students?role=STUDENT')
  const [tab, setTab] = useState('faculty')
  const [adding, setAdding] = useState(false)
  const rows = tab === 'faculty' ? faculty.data : students.data

  const addFaculty = async (form) => {
    await api('/students/faculty', 'POST', form)
    await faculty.reload()
  }

  return (
    <>
      <div className="row page-head">
        <h1>Users</h1>
        <button onClick={() => setAdding(true)}>+ Add faculty</button>
      </div>
      <div className="tabs">
        <button className={tab === 'faculty' ? 'active' : ''} onClick={() => setTab('faculty')}>Faculty ({faculty.data.length})</button>
        <button className={tab === 'students' ? 'active' : ''} onClick={() => setTab('students')}>Students ({students.data.length})</button>
      </div>
      <p className="error">{faculty.error || students.error}</p>
      <div className="grid cards">
        {rows.map((u) => (
          <div className="card person" key={u.id}>
            <Avatar name={u.name} />
            <div><strong>{u.name}</strong><small>{u.email}</small></div>
          </div>
        ))}
      </div>
      {rows.length === 0 && <Empty icon="users">Nobody here yet.</Empty>}
      {adding && (
        <Modal title="Faculty account" onClose={() => setAdding(false)}>
          <UserForm title="Add Faculty" onSave={addFaculty} />
        </Modal>
      )}
    </>
  )
}
