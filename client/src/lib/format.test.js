import { describe, expect, it } from 'vitest'
import { formatDate, isFuture, toDateInput } from './format'

describe('format helpers', () => {
  it('turns a stored date into the yyyy-mm-dd value a date input needs', () => {
    expect(toDateInput('2026-12-10T00:00:00.000Z')).toBe('2026-12-10')
  })

  it('returns an empty string for missing or invalid dates', () => {
    expect(toDateInput(undefined)).toBe('')
    expect(toDateInput('not a date')).toBe('')
  })

  it('formats a date as a short month and year', () => {
    expect(formatDate('2024-06-30T00:00:00.000Z')).toMatch(/Jun.*2024/)
  })

  it('knows whether a date is in the future', () => {
    expect(isFuture('2999-01-01')).toBe(true)
    expect(isFuture('2000-01-01')).toBe(false)
  })
})
