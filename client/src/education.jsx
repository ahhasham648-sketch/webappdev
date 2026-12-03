import { useState } from 'react'
import { useAuth } from './auth/AuthContext'
import useCollection from './lib/useCollection'
import { formatDate, isFuture } from './lib/format'
import QualificationForm from './forms/QualificationForm'

export default function Education() {
  const { isAdmin } = useAuth()
  const { items, loading, error, create, update, remove } = useCollection('qualifications')
  // null = no form open, {} = adding, a record = editing that record
  const [editing, setEditing] = useState(null)
  const [actionError, setActionError] = useState('')

  const handleSave = async (values) => {
    if (editing?._id) await update(editing._id, values)
    else await create(values)
    setEditing(null)
  }

  const handleDelete = async (item) => {
    if (!window.confirm(`Delete "${item.title}"?`)) return
    setActionError('')
    try {
      await remove(item._id)
    } catch (err) {
      setActionError(err.message)
    }
  }

  return (
    <main className="education-page">
      <section className="education-hero">
        <p className="section-label">Education</p>
        <h2>My academic background and current learning path.</h2>
        <p>
          My education is focused on game programming, software development,
          interactive systems, problem solving, and building practical projects
          through hands-on coursework.
        </p>
      </section>

      {isAdmin && (
        <div className="admin-toolbar">
          <span className="admin-badge">Admin</span>
          {!editing && (
            <button className="button primary-button" type="button" onClick={() => setEditing({})}>
              + Add qualification
            </button>
          )}
        </div>
      )}

      {isAdmin && editing && (
        <QualificationForm
          key={editing._id || 'new'}
          initial={editing}
          onSubmit={handleSave}
          onCancel={() => setEditing(null)}
        />
      )}

      {(error || actionError) && <p className="form-error" role="alert">{error || actionError}</p>}
      {loading && <p className="status-text">Loading education…</p>}
      {!loading && !error && items.length === 0 && (
        <p className="status-text">No qualifications have been added yet.</p>
      )}

      <section className="education-grid">
        {items.map((item, index) => (
          <article
            className={`education-card${index === 0 ? ' featured-education' : ''}`}
            key={item._id}
          >
            <p className="education-date">
              {isFuture(item.completion)
                ? `In progress · expected ${formatDate(item.completion)}`
                : `Completed ${formatDate(item.completion)}`}
            </p>
            <h3>{item.title}</h3>
            {item.institution && <p className="education-school">{item.institution}</p>}
            <p>{item.description}</p>

            {isAdmin && (
              <div className="card-actions">
                <button className="link-button" type="button" onClick={() => setEditing(item)}>
                  Edit
                </button>
                <button className="link-button danger" type="button" onClick={() => handleDelete(item)}>
                  Delete
                </button>
              </div>
            )}
          </article>
        ))}
      </section>

      <section className="coursework-section">
        <h3>Relevant Coursework and Skills</h3>
        <ul className="coursework-list">
          <li>React components and page routing</li>
          <li>HTML, CSS, and responsive layout design</li>
          <li>JavaScript programming fundamentals</li>
          <li>Node.js, Express, and MongoDB APIs</li>
        </ul>
      </section>
    </main>
  )
}
