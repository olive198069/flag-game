const API_BASE = 'https://restcountries.com/v3.1'
const FIELDS = 'name,flags,region,translations,cca2,population'

export async function fetchAllCountries() {
  const res = await fetch(`${API_BASE}/all?fields=${FIELDS}`)
  if (!res.ok) throw new Error(`API 請求失敗：${res.status}`)
  return res.json()
}
