import { afterEach, expect, test } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import Register from './Register.jsx'
import { validateUser } from '../validate.js'

afterEach(cleanup)

test('shows a message when the form is empty', () => {
  render(<Register />)
  fireEvent.click(screen.getByText('Create account'))
  expect(screen.getByText('Name is required')).toBeTruthy()
})

test('checks email and password', () => {
  expect(validateUser({ name: 'Mahi', email: 'bad', password: 'secret123' })).toBe('Enter a valid email')
  expect(validateUser({ name: 'Mahi', email: 'm@x.com', password: 'short' })).toContain('8 characters')
  expect(validateUser({ name: 'Mahi', email: 'm@x.com', password: 'secret123' })).toBe('')
})
