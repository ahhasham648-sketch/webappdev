import { describe, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Signup from './signup'
import * as api from './lib/api'
import { renderWithProviders } from './test/utils'

async function fillForm({ password, confirm }) {
  await userEvent.type(screen.getByLabelText('Name'), 'Jordan Lee')
  await userEvent.type(screen.getByLabelText('Email'), 'jordan@example.com')
  await userEvent.type(screen.getByLabelText('Password'), password)
  await userEvent.type(screen.getByLabelText('Confirm Password'), confirm)
  await userEvent.click(screen.getByRole('button', { name: 'Sign Up' }))
}

describe('Sign Up page', () => {
  it('stops when the two passwords do not match', async () => {
    const signupSpy = vi.spyOn(api, 'signup')
    renderWithProviders(<Signup />)

    await fillForm({ password: 'secret123', confirm: 'secret456' })

    expect(await screen.findByRole('alert')).toHaveTextContent('Passwords do not match.')
    expect(signupSpy).not.toHaveBeenCalled()
  })

  it('sends only name, email and password to the API (never a role)', async () => {
    const signupSpy = vi.spyOn(api, 'signup').mockResolvedValue({})
    vi.spyOn(api, 'signin').mockRejectedValue(new Error('stop after sign up'))
    renderWithProviders(<Signup />)

    await fillForm({ password: 'secret123', confirm: 'secret123' })

    expect(signupSpy).toHaveBeenCalledWith({
      name: 'Jordan Lee',
      email: 'jordan@example.com',
      password: 'secret123',
    })
  })
})
