import { useAuth } from '../context/AuthContext'

export default function MyTickets() {
  const { user } = useAuth()

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-6">
      <h1 className="text-4xl font-bold">My Active Tickets</h1>
      <div className="mt-10 bg-zinc-900 rounded-3xl p-8">
        <div className="flex justify-between">
          <div>
            <div className="text-sky-400">CBE Bole Branch</div>
            <div className="text-6xl font-bold mt-2">Q-48291</div>
          </div>
          <div className="text-right">
            <div className="text-emerald-400">Position 3</div>
            <div className="text-4xl font-semibold">9 min</div>
          </div>
        </div>
      </div>
      <p className="text-center text-zinc-400 mt-8">No other active tickets</p>
    </div>
  )
}