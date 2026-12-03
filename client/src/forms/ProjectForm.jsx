import useForm from './useForm'
import { toDateInput } from '../lib/format'

const emptyProject = {
  title: '',
  type: '',
  firstname: 'Ahmad',
  lastname: 'Al-Hasham',
  email: 'a.h.hasham648@gmail.com',
  completion: '',
  description: '',
  tools: '',
  image: '',
}

// Create / edit form for a Project record.
export default function ProjectForm({ initial, onSubmit, onCancel }) {
  const editing = Boolean(initial?._id)
  const { values, handleChange, submit, error, submitting } = useForm({
    ...emptyProject,
    ...initial,
    completion: toDateInput(initial?.completion),
    tools: (initial?.tools || []).join(', '),
  })

  // The form edits tools as "a, b, c"; the API stores an array.
  const handleSubmit = (formValues) =>
    onSubmit({
      ...formValues,
      tools: formValues.tools
        .split(',')
        .map((tool) => tool.trim())
        .filter(Boolean),
    })

  return (
    <form className="contact-form app-form" onSubmit={submit(handleSubmit)}>
      <h3 className="form-title">{editing ? 'Edit project' : 'Add project'}</h3>

      <label>
        Title
        <input name="title" value={values.title} onChange={handleChange} required />
      </label>
      <label>
        Project Type
        <input name="type" value={values.type || ''} onChange={handleChange} placeholder="e.g. Unity 2D Game" />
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
      <label>
        Tools (comma separated)
        <input name="tools" value={values.tools} onChange={handleChange} placeholder="React, Node.js" />
      </label>
      <label>
        Image path or URL
        <input name="image" value={values.image || ''} onChange={handleChange} placeholder="/project-portfolio.png" />
      </label>
      <label className="message-field">
        Description
        <textarea name="description" rows="4" value={values.description} onChange={handleChange} required />
      </label>

      {error && <p className="form-error message-field" role="alert">{error}</p>}

      <div className="form-actions message-field">
        <button className="button primary-button" type="submit" disabled={submitting}>
          {submitting ? 'Saving…' : editing ? 'Save changes' : 'Add project'}
        </button>
        <button className="button secondary-button" type="button" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  )
}
