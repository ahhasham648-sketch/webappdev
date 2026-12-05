import { render } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { AuthProvider } from '../auth/AuthContext'

// Builds a JWT-shaped token that expires in an hour (the signature is not checked on the client).
export function fakeToken(payload = {}) {
  const encode = (obj) => btoa(JSON.stringify(obj)).replace(/=+$/, '')
  const exp = Math.floor(Date.now() / 1000) + 3600
  return `${encode({ alg: 'HS256', typ: 'JWT' })}.${encode({ exp, ...payload })}.signature`
}

// Puts a signed-in session in sessionStorage, the way AuthContext saves it.
export function signInAs(role, name = role === 'admin' ? 'Portfolio Admin' : 'Jordan Lee') {
  const user = { _id: '1', name, email: `${role}@example.com`, role }
  sessionStorage.setItem('jwt', JSON.stringify({ token: fakeToken({ _id: '1', role }), user }))
  return user
}

// Renders UI inside the auth provider and a router, optionally with extra routes
// so tests can see where a redirect went.
export function renderWithProviders(ui, { route = '/', path = '*', extraRoutes = [] } = {}) {
  return render(
    <AuthProvider>
      <MemoryRouter initialEntries={[route]}>
        <Routes>
          <Route path={path} element={ui} />
          {extraRoutes.map(([p, el]) => (
            <Route key={p} path={p} element={el} />
          ))}
        </Routes>
      </MemoryRouter>
    </AuthProvider>,
  )
}
