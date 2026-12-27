export function validateUser({ name, email, password }) {
  if (!name.trim()) return 'Name is required'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Enter a valid email'
  if (password.length < 8) return 'Password must be at least 8 characters'
  return ''
}
