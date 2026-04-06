import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { toast } from 'react-hot-toast'

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!username.trim() || !password) return toast.error('Enter username and password')
    try {
      await login(username, password)
      toast.success('Logged in')
      navigate('/customer/dashboard')
    } catch (err) {
      toast.error(err.message || 'Login failed')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-950 px-6">
      <div className="max-w-md w-full bg-zinc-900 rounded-3xl p-10 border border-zinc-700">
        <h1 className="text-4xl font-bold text-center mb-8 text-sky-400">Queuewise</h1>
        <h2 className="text-2xl font-semibold text-center mb-8">Sign in</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm mb-2">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-2xl px-5 py-4 focus:outline-none focus:border-sky-400"
              placeholder="Enter your username"
              required
            />
          </div>

          <div>
            <label className="block text-sm mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-2xl px-5 py-4 focus:outline-none focus:border-sky-400"
              placeholder="Enter your password"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-white text-black py-5 rounded-2xl font-semibold text-xl hover:bg-sky-400 hover:text-white transition-all mt-8"
          >
            Sign in
          </button>
        </form>

        <p className="text-center text-xs text-zinc-500 mt-10">
          Need an account? <a href="/register" className="text-sky-400">Create one</a>
        </p>
      </div>
    </div>
  )
}