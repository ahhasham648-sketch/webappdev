import useForm from './useForm'
import { toDateInput } from '../lib/format'

const emptyQualification = {
  title: '',
  institution: '',
  firstname: 'Ahmad',
  lastname: 'Al-Hasham',
  email: 'a.h.hasham648@gmail.com',
  completion: '',
  description: '',
}

// Create / edit form for an Education (Qualification) record.
export default function QualificationForm({ initial, onSubmit, onCancel }) {
  const editing = Boolean(initial?._id)
  const { values, handleChange, submit, error, submitting } = useForm({
    ...emptyQualification,
    ...initial,
    completion: toDateInput(initial?.completion),
  })

  return (
    <form className="contact-form app-form" onSubmit={submit(onSubmit)}>
      <h3 className="form-title">{editing ? 'Edit qualification' : 'Add qualification'}</h3>

      <label>
        Title
        <input name="title" value={values.title} onChange={handleChange} required />
      </label>
      <label>
        Institution
        <input name="institution" value={values.institution || ''} onChange={handleChange} />
      </label>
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
        Completion Date
        <input name="completion" type="date" value={values.completion} onChange={handleChange} required />
      </label>
      <label className="message-field">
        Description
        <textarea name="description" rows="4" value={values.description} onChange={handleChange} required />
      </label>

      {error && <p className="form-error message-field" role="alert">{error}</p>}

      <div className="form-actions message-field">
        <button className="button primary-button" type="submit" disabled={submitting}>
          {submitting ? 'Saving…' : editing ? 'Save changes' : 'Add qualification'}
        </button>
        <button className="button secondary-button" type="button" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  )
}
