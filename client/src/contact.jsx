import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from './auth/AuthContext'
import { createItem } from './lib/api'
import ContactForm from './forms/ContactForm'

export default function Contact() {
  const navigate = useNavigate()
  const { isAdmin } = useAuth()

  // Saves the message to MongoDB, then returns to Home with a confirmation.
  const handleSubmit = async (values) => {
    await createItem('contacts', values)
    navigate('/', { state: { flash: 'Thanks! Your message was sent.' } })
  }

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <p className="section-label">Contact Me</p>
        <h2>Let&apos;s connect about a project or opportunity.</h2>
        <p>
          Use the form below to send your contact information and message. After
          submitting, you will be redirected back to the Home page.
        </p>
      </section>

      {isAdmin && (
        <div className="admin-toolbar">
          <span className="admin-badge">Admin</span>
          <Link className="button secondary-button" to="/messages">
            Manage messages
          </Link>
        </div>
      )}

      <section className="contact-layout">
        <ContactForm onSubmit={handleSubmit} />

        <aside className="contact-card">
          <h3>Contact Details</h3>
          <p>
            I am open to discussing school projects, web development ideas, and
            learning opportunities.
          </p>
          <ul>
            <li>Email: a.h.hasham648@gmail.com</li>
            <li>Location: Toronto, Ontario</li>
            <li>Focus: Game Development, React, and web development</li>
          </ul>
        </aside>
      </section>
    </main>
  )
}
