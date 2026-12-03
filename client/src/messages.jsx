import { useState } from 'react'
import useCollection from './lib/useCollection'
import ContactForm from './forms/ContactForm'

// Admin-only page: read, edit and delete messages sent through the Contact form.
export default function Messages() {
  const { items, loading, error, update, remove, removeAll } = useCollection('contacts')
  const [editingId, setEditingId] = useState(null)
  const [actionError, setActionError] = useState('')

  const run = async (action) => {
    setActionError('')
    try {
      await action()
    } catch (err) {
      setActionError(err.message)
    }
  }

  const handleDelete = (message) => {
    if (!window.confirm(`Delete the message from ${message.firstname} ${message.lastname}?`)) return
    run(() => remove(message._id))
  }

  const handleDeleteAll = () => {
    if (!window.confirm('Delete ALL contact messages? This cannot be undone.')) return
    run(removeAll)
  }

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <p className="section-label">Admin · Messages</p>
        <h2>Contact messages</h2>
        <p>Messages sent through the Contact form are stored in MongoDB. Only the admin can see them.</p>
      </section>

      <div className="admin-toolbar">
        <span className="admin-badge">Admin</span>
        <span className="status-text">{items.length} message{items.length === 1 ? '' : 's'}</span>
        {items.length > 0 && (
          <button className="button danger-button" type="button" onClick={handleDeleteAll}>
            Delete all
          </button>
        )}
      </div>

      {(error || actionError) && <p className="form-error" role="alert">{error || actionError}</p>}
      {loading && <p className="status-text">Loading messages…</p>}
      {!loading && !error && items.length === 0 && <p className="status-text">No messages yet.</p>}

      <section className="message-list">
        {items.map((message) =>
          editingId === message._id ? (
            <ContactForm
              key={message._id}
              initial={message}
              submitLabel="Save changes"
              onSubmit={async (values) => {
                await update(message._id, values)
                setEditingId(null)
              }}
              onCancel={() => setEditingId(null)}
            />
          ) : (
            <article className="message-card" key={message._id}>
              <header>
                <h3>
                  {message.firstname} {message.lastname}
                </h3>
                <time dateTime={message.created}>{new Date(message.created).toLocaleString()}</time>
              </header>
              <p className="message-meta">
                <a href={`mailto:${message.email}`}>{message.email}</a>
                {message.phone && <> · {message.phone}</>}
              </p>
              <p>{message.message}</p>
              <div className="card-actions">
                <button className="link-button" type="button" onClick={() => setEditingId(message._id)}>
                  Edit
                </button>
                <button className="link-button danger" type="button" onClick={() => handleDelete(message)}>
                  Delete
                </button>
              </div>
            </article>
          ),
        )}
      </section>
    </main>
  )
}
