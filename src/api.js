import axios from 'axios'

const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api'


const api = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' },
})

export async function getUsers() {
  const res = await api.get('/')
  console.log(res.data);
  
  return res.data
}

export async function createUser(user) {
  const res = await api.post('/', user)
  return res.data
}

export async function deleteUser(id) {
  await api.delete(`/${id}`)
  return true
}

export async function healthCheck() {
  const res = await api.get('/health/check')
  return res.data
}

export default api
