import useForm from './useForm'

const emptyContact = { firstname: '', lastname: '', email: '', phone: '', message: '' }

// Contact form, used by visitors on the Contact page and by the admin to edit messages.
export default function ContactForm({ initial, onSubmit, onCancel, submitLabel = 'Send Message' }) {
  const { values, handleChange, submit, reset, error, submitting } = useForm({
    ...emptyContact,
    ...initial,
  })

  const handleSubmit = async (formValues) => {
    await onSubmit(formValues)
    if (!initial) reset()
  }

  return (
    <form className="contact-form" onSubmit={submit(handleSubmit)}>
      <label>
        First Name
        <input name="firstname" value={values.firstname} onChange={handleChange} required />
      </label>
      <label>
        Last Name
        <input name="lastname" value={values.lastname} onChange={handleChange} required />
      </label>
      <label>
        Email
        <input name="email" type="email" value={values.email} onChange={handleChange} required />
      </label>
      <label>
        Phone Number
        <input name="phone" type="tel" value={values.phone || ''} onChange={handleChange} />
      </label>
      <label className="message-field">
        Message
        <textarea name="message" rows="6" value={values.message || ''} onChange={handleChange} required />
      </label>

      {error && <p className="form-error message-field" role="alert">{error}</p>}

      <div className="form-actions message-field">
        <button className="button primary-button contact-submit" type="submit" disabled={submitting}>
          {submitting ? 'Sending…' : submitLabel}
        </button>
        {onCancel && (
          <button className="button secondary-button" type="button" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}
