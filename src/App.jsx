import React, { useEffect, useState } from 'react'
import api from './api'
import './App.css'

function App() {
  const [users, setUsers] = useState([])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('')

  useEffect(() => {
    fetchUsers()
  }, [])

  async function fetchUsers() {
    setStatus('Loading users...')
    try {
      const res = await api.get('/users')
      setUsers(res.data || [])
      setStatus('')
    } catch (err) {
      setStatus('Failed to load users')
    }
  }

  async function handleCreate(e) {
    e.preventDefault()
    if (!name || !email) return setStatus('Name and email required')
    setStatus('Creating user...')
    try {
      await api.post('/users', { name, email })
      setName('')
      setEmail('')
      await fetchUsers()
      setStatus('User created')
    } catch (err) {
      setStatus('Create failed')
    }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this user?')) return
    setStatus('Deleting...')
    try {
      await api.delete(`/users/${id}`)
      await fetchUsers()
      setStatus('Deleted')
    } catch (err) {
      setStatus('Delete failed')
    }
  }

  async function checkHealth() {
    setStatus('Checking backend...')
    try {
      const res = await api.get('/users/health/check')
      setStatus(res.data || 'OK')
    } catch (err) {
      setStatus('Backend unreachable')
    }
  }

  return (
    <div className="app-root">
      <header>
        <h1>Users (simple frontend)</h1>
        <div className="actions">
          <button onClick={fetchUsers}>Refresh</button>
          <button onClick={checkHealth}>Health</button>
        </div>
      </header>

      <main>
        <aside className="form">
          <h3>Create user</h3>
          <form onSubmit={handleCreate}>
            <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
            <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
            <button type="submit">Create</button>
          </form>
          <div className="status">{status}</div>
        </aside>

        <section className="list">
          <h3>All users</h3>
          <ul>
            {users.length === 0 && <li className="muted">No users found</li>}
            {users.map(u => (
              <li key={u.id} className="user-row">
                <div>
                  <strong>{u.name}</strong>
                  <div className="muted">{u.email}</div>
                </div>
                <div className="row-actions">
                  <button onClick={() => handleDelete(u.id)}>Delete</button>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  )
}

export default App
