import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useAuth } from './auth/AuthContext'
import useForm from './forms/useForm'

export default function Signup() {
  const { signup, isAuthenticated } = useAuth()
  // Shown on the Home page once the new account is signed in.
  const [welcome, setWelcome] = useState(null)
  const { values, handleChange, submit, error, submitting } = useForm({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  })

  // Once signed in (right after sign up, or if already signed in) go to Home.
  if (isAuthenticated) return <Navigate to="/" replace state={welcome ? { flash: welcome } : undefined} />

  const handleSubmit = async ({ name, email, password, confirmPassword }) => {
    if (password.length < 6) throw new Error('Password must be at least 6 characters.')
    if (password !== confirmPassword) throw new Error('Passwords do not match.')
    setWelcome(`Welcome, ${name}! Your account was created.`)
    await signup({ name, email, password })
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <p className="section-label">Sign Up</p>
        <h2>Create your account.</h2>
        <p className="auth-intro">Signed-in users can browse the portfolio content.</p>

        <form className="auth-form" onSubmit={submit(handleSubmit)}>
          <label>
            Name
            <input name="name" autoComplete="name" value={values.name} onChange={handleChange} required />
          </label>
          <label>
            Email
            <input name="email" type="email" autoComplete="email" value={values.email} onChange={handleChange} required />
          </label>
          <label>
            Password
            <input
              name="password"
              type="password"
              autoComplete="new-password"
              minLength={6}
              value={values.password}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Confirm Password
            <input
              name="confirmPassword"
              type="password"
              autoComplete="new-password"
              value={values.confirmPassword}
              onChange={handleChange}
              required
            />
          </label>

          {error && <p className="form-error" role="alert">{error}</p>}

          <button className="button primary-button" type="submit" disabled={submitting}>
            {submitting ? 'Creating account…' : 'Sign Up'}
          </button>
        </form>

        <p className="auth-switch">
          Already have an account? <Link to="/signin">Sign in</Link>
        </p>
      </section>
    </main>
  )
}
