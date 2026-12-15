import { getToken } from './auth'

export async function getData(url) {
  const token = getToken()
  const response = await fetch(url, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  })
  if (!response.ok) throw new Error('Request failed')
  return response.json()
}