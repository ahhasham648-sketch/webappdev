import { useState } from 'react'

// Controlled-form state: every input reads from and writes to `values`.
export default function useForm(initialValues) {
  const [values, setValues] = useState(initialValues)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
  }

  // Runs the async submit handler with loading + error state.
  const submit = (handler) => async (event) => {
    event.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      await handler(values)
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  const reset = (next = initialValues) => setValues(next)

  return { values, setValues, handleChange, submit, reset, error, setError, submitting }
}
