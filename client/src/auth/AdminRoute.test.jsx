import { describe, expect, it } from 'vitest'
import { screen } from '@testing-library/react'
import AdminRoute from './AdminRoute'
import { renderWithProviders, signInAs } from '../test/utils'

const protectedPage = (
  <AdminRoute>
    <p>Secret admin page</p>
  </AdminRoute>
)
const options = { route: '/messages', path: '/messages', extraRoutes: [['/signin', <p>Sign in page</p>]] }

describe('AdminRoute (protected route)', () => {
  it('sends visitors to the Sign In page', () => {
    renderWithProviders(protectedPage, options)
    expect(screen.getByText('Sign in page')).toBeInTheDocument()
    expect(screen.queryByText('Secret admin page')).not.toBeInTheDocument()
  })

  it('blocks regular users', () => {
    signInAs('user')
    renderWithProviders(protectedPage, options)
    expect(screen.getByRole('heading', { name: 'Admin access required.' })).toBeInTheDocument()
    expect(screen.queryByText('Secret admin page')).not.toBeInTheDocument()
  })

  it('lets the admin in', () => {
    signInAs('admin')
    renderWithProviders(protectedPage, options)
    expect(screen.getByText('Secret admin page')).toBeInTheDocument()
  })
})
