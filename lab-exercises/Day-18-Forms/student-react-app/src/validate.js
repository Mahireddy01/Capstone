export const emptyForm = { name: '', roll: '', email: '', department: '', gender: '' }

export function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Student name is required'
  if (!values.roll) errors.roll = 'Roll number is required'
  else if (!/^(?=.*\d)[A-Za-z0-9]{6,12}$/.test(values.roll))
    errors.roll = 'Use 6 to 12 letters and digits, with at least one digit'
  if (!values.email) errors.email = 'Email is required'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'Enter a valid email'
  if (!values.department) errors.department = 'Choose a department'
  if (!values.gender) errors.gender = 'Choose a gender'
  return errors
}
