import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { toast } from 'react-hot-toast'

export default function Register() {
  const navigate = useNavigate()
  const { register } = useAuth()
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!username || !password) return toast.error('Username and password required')
    if (password !== confirm) return toast.error('Passwords do not match')

    try {
      await register({ username, email, phone, password })
      toast.success('Account created — logged in')
      navigate('/customer/dashboard')
    } catch (err) {
      toast.error(err.message || 'Registration failed')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-950 px-6">
      <div className="max-w-md w-full bg-zinc-900 rounded-3xl p-10 border border-zinc-700">
        <h1 className="text-3xl font-bold text-center mb-6 text-sky-400">Create an account</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input className="w-full p-4 rounded-2xl bg-zinc-800 border border-zinc-700" placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} required />
          <input className="w-full p-4 rounded-2xl bg-zinc-800 border border-zinc-700" placeholder="Email (optional)" value={email} onChange={e => setEmail(e.target.value)} />
          <input className="w-full p-4 rounded-2xl bg-zinc-800 border border-zinc-700" placeholder="Phone (optional)" value={phone} onChange={e => setPhone(e.target.value)} />
          <input type="password" className="w-full p-4 rounded-2xl bg-zinc-800 border border-zinc-700" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required />
          <input type="password" className="w-full p-4 rounded-2xl bg-zinc-800 border border-zinc-700" placeholder="Confirm password" value={confirm} onChange={e => setConfirm(e.target.value)} required />

          <button type="submit" className="w-full bg-sky-500 py-4 rounded-2xl font-semibold">Create account</button>
        </form>

        <p className="text-center text-xs text-zinc-500 mt-6">Already have an account? <a href="/login" className="text-sky-400">Sign in</a></p>
      </div>
    </div>
  )
}
