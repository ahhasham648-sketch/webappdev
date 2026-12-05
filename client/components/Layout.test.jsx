import { describe, expect, it } from 'vitest'
import { screen } from '@testing-library/react'
import Layout from './Layout'
import { renderWithProviders, signInAs } from '../src/test/utils'

describe('Layout navigation', () => {
  it('shows Sign in and Sign up to visitors', () => {
    renderWithProviders(<Layout />)
    expect(screen.getByRole('link', { name: 'Sign in' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Sign up' })).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Messages' })).not.toBeInTheDocument()
  })

  it('shows a regular user their name but no admin links', () => {
    signInAs('user')
    renderWithProviders(<Layout />)
    expect(screen.getByText('Jordan Lee')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Sign out' })).toBeInTheDocument()
    expect(screen.queryByText('Admin')).not.toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Messages' })).not.toBeInTheDocument()
  })

  it('shows the admin badge and the Messages link to the admin', () => {
    signInAs('admin')
    renderWithProviders(<Layout />)
    expect(screen.getByText('Admin')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Messages' })).toHaveAttribute('href', '/messages')
  })
})
