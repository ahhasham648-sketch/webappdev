import { useCallback, useEffect, useState } from 'react'
import { useAuth } from '../auth/AuthContext'
import * as api from './api'

// Loads one API collection (e.g. "projects") into React state and exposes
// create / update / remove helpers that keep that state in sync with MongoDB.
export default function useCollection(resource, { enabled = true } = {}) {
  const { token, clearSession } = useAuth()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(enabled)
  const [error, setError] = useState('')
  const [reloadKey, setReloadKey] = useState(0)

  const handleAuthError = useCallback(
    (err) => {
      if (err.status === 401) clearSession()
      throw err
    },
    [clearSession],
  )

  useEffect(() => {
    if (!enabled) return undefined
    let ignore = false
    api
      .listItems(resource, token)
      .then((data) => {
        if (ignore) return
        setItems(data)
        setError('')
      })
      .catch((err) => {
        if (ignore) return
        if (err.status === 401) clearSession()
        setError(err.message)
      })
      .finally(() => {
        if (!ignore) setLoading(false)
      })
    return () => {
      ignore = true
    }
  }, [resource, token, enabled, reloadKey, clearSession])

  const reload = useCallback(() => setReloadKey((key) => key + 1), [])

  const create = useCallback(
    async (data) => {
      const created = await api.createItem(resource, data, token).catch(handleAuthError)
      setItems((prev) => [created, ...prev])
      return created
    },
    [resource, token, handleAuthError],
  )

  const update = useCallback(
    async (id, data) => {
      const updated = await api.updateItem(resource, id, data, token).catch(handleAuthError)
      setItems((prev) => prev.map((item) => (item._id === id ? updated : item)))
      return updated
    },
    [resource, token, handleAuthError],
  )

  const remove = useCallback(
    async (id) => {
      await api.deleteItem(resource, id, token).catch(handleAuthError)
      setItems((prev) => prev.filter((item) => item._id !== id))
    },
    [resource, token, handleAuthError],
  )

  const removeAll = useCallback(async () => {
    await api.deleteAllItems(resource, token).catch(handleAuthError)
    setItems([])
  }, [resource, token, handleAuthError])

  return { items, loading, error, reload, create, update, remove, removeAll }
}
