import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from './AuthContext'

// Protected route: only a signed-in admin may see its children.
export default function AdminRoute({ children }) {
  const { isAuthenticated, isAdmin } = useAuth()
  const location = useLocation()

  if (!isAuthenticated) return <Navigate to="/signin" replace state={{ from: location }} />
  if (!isAdmin) {
    return (
      <main className="auth-page">
        <section className="auth-card">
          <p className="section-label">Access denied</p>
          <h2>Admin access required.</h2>
          <p className="auth-intro">Your account can view the portfolio but cannot manage it.</p>
        </section>
      </main>
    )
  }
  return children
}
