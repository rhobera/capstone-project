import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { toast } from 'react-hot-toast'

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [name, setName] = useState('')
  const [role, setRole] = useState('customer')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim()) return toast.error('Please enter your name')
    
    login(name, role)
    toast.success(`Logged in as ${role}`)
    
    if (role === 'customer') navigate('/customer/dashboard')
    else navigate('/staff/dashboard')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-950 px-6">
      <div className="max-w-md w-full bg-zinc-900 rounded-3xl p-10 border border-zinc-700">
        <h1 className="text-4xl font-bold text-center mb-8 text-sky-400">Queuewise</h1>
        <h2 className="text-2xl font-semibold text-center mb-8">Welcome back</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm mb-2">Your Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-2xl px-5 py-4 focus:outline-none focus:border-sky-400"
              placeholder="Enter your full name"
              required
            />
          </div>

          <div>
            <label className="block text-sm mb-2">I am a...</label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setRole('customer')}
                className={`py-4 rounded-2xl font-medium transition-all ${role === 'customer' ? 'bg-sky-500 text-white' : 'bg-zinc-800 hover:bg-zinc-700'}`}
              >
                Customer
              </button>
              <button
                type="button"
                onClick={() => setRole('staff')}
                className={`py-4 rounded-2xl font-medium transition-all ${role === 'staff' ? 'bg-sky-500 text-white' : 'bg-zinc-800 hover:bg-zinc-700'}`}
              >
                Staff
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-white text-black py-5 rounded-2xl font-semibold text-xl hover:bg-sky-400 hover:text-white transition-all mt-8"
          >
            Continue →
          </button>
        </form>

        <p className="text-center text-xs text-zinc-500 mt-10">
          Demo login • No real authentication needed for capstone
        </p>
      </div>
    </div>
  )
}