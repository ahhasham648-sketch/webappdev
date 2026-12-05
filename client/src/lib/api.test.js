import { describe, expect, it, vi } from 'vitest'
import { createItem, request } from './api'

function mockFetch(status, body) {
  return vi.spyOn(globalThis, 'fetch').mockResolvedValue({
    ok: status >= 200 && status < 300,
    status,
    json: () => Promise.resolve(body),
  })
}

describe('api client', () => {
  it('sends the JWT as a Bearer token and JSON body', async () => {
    const fetchSpy = mockFetch(201, { _id: 'p1', title: 'New' })
    const result = await createItem('projects', { title: 'New' }, 'abc.def.ghi')

    expect(result).toEqual({ _id: 'p1', title: 'New' })
    const [url, options] = fetchSpy.mock.calls[0]
    expect(url).toBe('/api/projects')
    expect(options.method).toBe('POST')
    expect(options.headers.Authorization).toBe('Bearer abc.def.ghi')
    expect(JSON.parse(options.body)).toEqual({ title: 'New' })
  })

  it('throws the server error message with its status code', async () => {
    mockFetch(403, { error: 'Admin access required.' })
    await expect(request('/api/contacts')).rejects.toMatchObject({
      message: 'Admin access required.',
      status: 403,
    })
  })

  it('explains when the server cannot be reached', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('Failed to fetch'))
    await expect(request('/api/projects')).rejects.toThrow('Cannot reach the server')
  })
})
