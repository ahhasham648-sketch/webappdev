import { useState } from 'react'
import { useAuth } from './auth/AuthContext'
import useCollection from './lib/useCollection'
import { formatDate } from './lib/format'
import ProjectForm from './forms/ProjectForm'

export default function Project() {
  const { isAdmin } = useAuth()
  const { items, loading, error, create, update, remove } = useCollection('projects')
  // null = no form open, {} = adding, a record = editing that record
  const [editing, setEditing] = useState(null)
  const [actionError, setActionError] = useState('')

  const handleSave = async (values) => {
    if (editing?._id) await update(editing._id, values)
    else await create(values)
    setEditing(null)
  }

  const handleDelete = async (project) => {
    if (!window.confirm(`Delete "${project.title}"?`)) return
    setActionError('')
    try {
      await remove(project._id)
    } catch (err) {
      setActionError(err.message)
    }
  }

  return (
    <main className="projects-page">
      <section className="projects-hero">
        <p className="section-label">Projects</p>
        <h2>Selected work that shows what I am building and learning.</h2>
        <p>
          These projects highlight my experience with web development, React,
          software design, and practical problem solving.
        </p>
      </section>

      {isAdmin && (
        <div className="admin-toolbar">
          <span className="admin-badge">Admin</span>
          {!editing && (
            <button className="button primary-button" type="button" onClick={() => setEditing({})}>
              + Add project
            </button>
          )}
        </div>
      )}

      {isAdmin && editing && (
        <ProjectForm
          key={editing._id || 'new'}
          initial={editing}
          onSubmit={handleSave}
          onCancel={() => setEditing(null)}
        />
      )}

      {(error || actionError) && <p className="form-error" role="alert">{error || actionError}</p>}
      {loading && <p className="status-text">Loading projects…</p>}
      {!loading && !error && items.length === 0 && (
        <p className="status-text">No projects have been added yet.</p>
      )}

      <section className="projects-grid" aria-label="Project list">
        {items.map((project, index) => (
          <article className="project-card" key={project._id}>
            {project.image && (
              <img
                className="project-image"
                src={project.image}
                alt={`${project.title} screenshot`}
                width="800"
                height="500"
                decoding="async"
                // The first card is above the fold: load it right away; the rest can wait.
                loading={index < 3 ? 'eager' : 'lazy'}
                fetchPriority={index === 0 ? 'high' : 'auto'}
              />
            )}
            <p className="project-type">
              {[project.type, formatDate(project.completion)].filter(Boolean).join(' · ')}
            </p>
            <h3>{project.title}</h3>
            <p>{project.description}</p>

            {project.tools?.length > 0 && (
              <ul className="project-tools" aria-label={`${project.title} tools`}>
                {project.tools.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            )}

            {isAdmin && (
              <div className="card-actions">
                <button className="link-button" type="button" onClick={() => setEditing(project)}>
                  Edit
                </button>
                <button className="link-button danger" type="button" onClick={() => handleDelete(project)}>
                  Delete
                </button>
              </div>
            )}
          </article>
        ))}
      </section>
    </main>
  )
}
