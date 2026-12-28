import { api } from '../api.js'
import UserForm from './UserForm.jsx'

export default function Register() {
  return <UserForm title="Student Registration" onSave={(form) => api('/auth/register', 'POST', form)} />
}
