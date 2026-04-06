import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { toast } from 'react-hot-toast'

export default function StaffDashboard() {
  const { user } = useAuth()
  const [current, setCurrent] = useState(7)

  useEffect(() => {
    const i = setInterval(() => {
      setCurrent(prev => prev + 1)
    }, 10000)
    return () => clearInterval(i)
  }, [])

  const callNext = () => {
    toast.success(`Called customer #${current}`)
    setCurrent(prev => prev + 1)
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-6">
      <h1 className="text-4xl font-bold">Staff Dashboard</h1>
      <p className="text-zinc-400">Logged in as {user?.name}</p>

      <div className="mt-12 bg-zinc-900 rounded-3xl p-10 text-center">
        <div className="text-8xl font-bold text-emerald-400 mb-4">{current}</div>
        <p className="text-xl">Next customer</p>
        <button
          onClick={callNext}
          className="mt-10 bg-white text-black px-16 py-6 rounded-3xl text-2xl font-semibold"
        >
          CALL NEXT →
        </button>
      </div>
    </div>
  )
}