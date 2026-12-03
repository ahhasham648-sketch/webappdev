// Turns a stored date into the yyyy-mm-dd string an <input type="date"> needs.
export function toDateInput(value) {
  if (!value) return ''
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? '' : date.toISOString().slice(0, 10)
}

export function formatDate(value) {
  if (!value) return ''
  return new Date(value).toLocaleDateString('en-CA', {
    year: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  })
}

export function isFuture(value) {
  return value && new Date(value).getTime() > Date.now()
}
