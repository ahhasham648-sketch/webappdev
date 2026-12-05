import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ProjectForm from './ProjectForm'
import QualificationForm from './QualificationForm'
import ContactForm from './ContactForm'

describe('ProjectForm', () => {
  it('fills the form when editing an existing project', () => {
    const project = {
      _id: 'p1', title: 'In The Spire', type: 'Unity 2D Game', firstname: 'Ahmad', lastname: 'Al-Hasham',
      email: 'a@b.com', completion: '2026-12-15T00:00:00.000Z', description: 'A platformer', tools: ['Unity', 'C#'],
    }
    render(<ProjectForm initial={project} onSubmit={vi.fn()} onCancel={vi.fn()} />)

    expect(screen.getByRole('heading', { name: 'Edit project' })).toBeInTheDocument()
    expect(screen.getByLabelText('Title')).toHaveValue('In The Spire')
    expect(screen.getByLabelText('Completion Date')).toHaveValue('2026-12-15')
    expect(screen.getByLabelText('Tools (comma separated)')).toHaveValue('Unity, C#')
  })

  it('turns the comma separated tools into a list when submitted', async () => {
    const onSubmit = vi.fn().mockResolvedValue()
    render(<ProjectForm initial={{}} onSubmit={onSubmit} onCancel={vi.fn()} />)

    await userEvent.type(screen.getByLabelText('Title'), 'Weather App')
    await userEvent.type(screen.getByLabelText('Completion Date'), '2026-10-20')
    await userEvent.type(screen.getByLabelText('Tools (comma separated)'), 'React,  Node.js , ,CSS')
    await userEvent.type(screen.getByLabelText('Description'), 'Shows the forecast.')
    await userEvent.click(screen.getByRole('button', { name: 'Add project' }))

    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({ title: 'Weather App', tools: ['React', 'Node.js', 'CSS'], completion: '2026-10-20' }),
    )
  })
})

describe('QualificationForm', () => {
  it('shows the API error and keeps the form open', async () => {
    const onSubmit = vi.fn().mockRejectedValue(new Error('Title is required'))
    render(<QualificationForm initial={{}} onSubmit={onSubmit} onCancel={vi.fn()} />)

    await userEvent.type(screen.getByLabelText('Title'), 'Diploma')
    await userEvent.type(screen.getByLabelText('Completion Date'), '2024-06-30')
    await userEvent.type(screen.getByLabelText('Description'), 'Done.')
    await userEvent.click(screen.getByRole('button', { name: 'Add qualification' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('Title is required')
    expect(screen.getByLabelText('Title')).toHaveValue('Diploma')
  })
})

describe('ContactForm', () => {
  it('submits the message and clears the form', async () => {
    const onSubmit = vi.fn().mockResolvedValue()
    render(<ContactForm onSubmit={onSubmit} />)

    await userEvent.type(screen.getByLabelText('First Name'), 'Taylor')
    await userEvent.type(screen.getByLabelText('Last Name'), 'Morgan')
    await userEvent.type(screen.getByLabelText('Email'), 'taylor@example.com')
    await userEvent.type(screen.getByLabelText('Message'), 'Hello!')
    await userEvent.click(screen.getByRole('button', { name: 'Send Message' }))

    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({ firstname: 'Taylor', lastname: 'Morgan', email: 'taylor@example.com', message: 'Hello!' }),
    )
    expect(screen.getByLabelText('First Name')).toHaveValue('')
  })
})
