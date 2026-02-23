import { useState, useEffect } from 'react'
import { fetchAllCountries } from '../utils/api'
import { getChineseName } from '../utils/chineseNames'

// Module-level cache — 同一 session 只 fetch 一次
let countryCache = null

export function useCountries() {
  const [countries, setCountries] = useState(countryCache || [])
  const [loading, setLoading] = useState(!countryCache)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (countryCache) return
    setLoading(true)
    fetchAllCountries()
      .then(raw => {
        const normalized = raw
          .filter(c => c.region !== 'Antarctic')
          .map(c => ({ ...c, chineseName: getChineseName(c) }))
        countryCache = normalized
        setCountries(normalized)
        setError(null)
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  function retry() {
    countryCache = null
    setError(null)
    setLoading(true)
    fetchAllCountries()
      .then(raw => {
        const normalized = raw
          .filter(c => c.region !== 'Antarctic')
          .map(c => ({ ...c, chineseName: getChineseName(c) }))
        countryCache = normalized
        setCountries(normalized)
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }

  return { countries, loading, error, retry }
}
