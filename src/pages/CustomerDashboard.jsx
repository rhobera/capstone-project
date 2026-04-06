import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function CustomerDashboard() {
  const navigate = useNavigate()
  const { user } = useAuth()

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-6">
      <h1 className="text-4xl font-bold mb-2">Welcome, {user?.name} 👋</h1>
      <p className="text-zinc-400">What would you like to do today?</p>

      <div className="grid grid-cols-2 gap-6 mt-12 max-w-2xl">
        <button
          onClick={() => navigate('/places')}
          className="bg-zinc-900 hover:bg-zinc-800 p-8 rounded-3xl text-left"
        >
          <div className="text-sky-400 text-3xl mb-4">📍</div>
          <h3 className="text-2xl font-semibold">Browse Places</h3>
          <p className="text-zinc-400 mt-2">Find banks, hospitals near you</p>
        </button>

        <button
          onClick={() => navigate('/customer/my-tickets')}
          className="bg-zinc-900 hover:bg-zinc-800 p-8 rounded-3xl text-left"
        >
          <div className="text-emerald-400 text-3xl mb-4">🎟️</div>
          <h3 className="text-2xl font-semibold">My Tickets</h3>
          <p className="text-zinc-400 mt-2">View active queues</p>
        </button>
      </div>
    </div>
  )
}