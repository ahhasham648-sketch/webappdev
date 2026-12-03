import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from './auth/AuthContext'
import useForm from './forms/useForm'

export default function Signin() {
  const { signin, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const redirectTo = location.state?.from?.pathname || '/'
  const { values, handleChange, submit, error, submitting } = useForm({ email: '', password: '' })

  if (isAuthenticated) return <Navigate to={redirectTo} replace />

  const handleSubmit = async ({ email, password }) => {
    await signin(email, password)
    navigate(redirectTo, { replace: true })
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <p className="section-label">Sign In</p>
        <h2>Welcome back.</h2>
        <p className="auth-intro">Sign in to your account to continue.</p>

        <form className="auth-form" onSubmit={submit(handleSubmit)}>
          <label>
            Email
            <input name="email" type="email" autoComplete="email" value={values.email} onChange={handleChange} required />
          </label>
          <label>
            Password
            <input
              name="password"
              type="password"
              autoComplete="current-password"
              value={values.password}
              onChange={handleChange}
              required
            />
          </label>

          {error && <p className="form-error" role="alert">{error}</p>}

          <button className="button primary-button" type="submit" disabled={submitting}>
            {submitting ? 'Signing in…' : 'Sign In'}
          </button>
        </form>

        <p className="auth-switch">
          New here? <Link to="/signup">Create an account</Link>
        </p>
      </section>
    </main>
  )
}
