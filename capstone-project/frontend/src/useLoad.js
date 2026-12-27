import { useCallback, useEffect, useState } from 'react'
import { api } from './api.js'

// Loads a GET endpoint and tracks loading and error state.
export function useLoad(path) {
  const [data, setData] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  const reload = useCallback(async () => {
    try {
      setData(await api(path))
      setError('')
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }, [path])

  useEffect(() => { reload() }, [reload])
  return { data, error, loading, reload }
}
