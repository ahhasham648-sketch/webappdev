import { describe, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Signin from './signin'
import * as api from './lib/api'
import { fakeToken, renderWithProviders } from './test/utils'

describe('Sign In page', () => {
  it('renders the email and password fields', () => {
    renderWithProviders(<Signin />)
    expect(screen.getByRole('heading', { name: 'Welcome back.' })).toBeInTheDocument()
    expect(screen.getByLabelText('Email')).toHaveAttribute('type', 'email')
    expect(screen.getByLabelText('Password')).toHaveAttribute('type', 'password')
  })

  it('shows the server error when the password is wrong', async () => {
    vi.spyOn(api, 'signin').mockRejectedValue(new Error("Email and password don't match."))
    renderWithProviders(<Signin />)

    await userEvent.type(screen.getByLabelText('Email'), 'admin@portfolio.com')
    await userEvent.type(screen.getByLabelText('Password'), 'wrong-password')
    await userEvent.click(screen.getByRole('button', { name: 'Sign In' }))

    expect(await screen.findByRole('alert')).toHaveTextContent("Email and password don't match.")
  })

  it('saves the session and goes to the Home page after signing in', async () => {
    const user = { _id: '1', name: 'Portfolio Admin', email: 'admin@portfolio.com', role: 'admin' }
    vi.spyOn(api, 'signin').mockResolvedValue({ token: fakeToken({ role: 'admin' }), user })
    renderWithProviders(<Signin />, { route: '/signin', path: '/signin', extraRoutes: [['/', <p>Home page</p>]] })

    await userEvent.type(screen.getByLabelText('Email'), 'admin@portfolio.com')
    await userEvent.type(screen.getByLabelText('Password'), 'correct-password')
    await userEvent.click(screen.getByRole('button', { name: 'Sign In' }))

    expect(await screen.findByText('Home page')).toBeInTheDocument()
    expect(JSON.parse(sessionStorage.getItem('jwt')).user.role).toBe('admin')
  })
})
