import { useParams, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { joinQueue } from '../lib/api'
import { toast } from 'react-hot-toast'
import { ArrowLeft, Users, Clock } from 'lucide-react'

export default function PlaceDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [ticket, setTicket] = useState(null)
  const [position, setPosition] = useState(12)
  const [eta, setEta] = useState(18)

  // Simulate live update
  useEffect(() => {
    const interval = setInterval(() => {
      setPosition(prev => (prev > 1 ? prev - 1 : 1))
      setEta(prev => (prev > 0 ? prev - 1 : 0))
    }, 8000)
    return () => clearInterval(interval)
  }, [])

  const handleJoin = async () => {
    const data = await joinQueue(id, "General Service")
    setTicket(data)
    toast.success("You joined the queue!")
  }

  if (ticket) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white text-black rounded-3xl p-8 text-center">
          <h2 className="text-2xl font-bold mb-6">Your Digital Ticket</h2>
          <div className="bg-zinc-100 p-6 rounded-2xl mb-8">
            <QRCodeSVG value={ticket.ticketId} size={220} className="mx-auto" />
          </div>
          <div className="text-6xl font-bold text-emerald-600 mb-2">{ticket.ticketId}</div>
          <div className="flex justify-between text-lg mb-8">
            <div>Position: <span className="font-bold">{position}</span></div>
            <div>ETA: <span className="font-bold">{eta} min</span></div>
          </div>
          <button
            onClick={() => navigate('/customer/my-tickets')}
            className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-semibold"
          >
            View My Tickets
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 p-6">
        <ArrowLeft /> Back
      </button>
      <div className="max-w-2xl mx-auto px-6">
        <h1 className="text-3xl font-bold">Commercial Bank of Ethiopia - Bole</h1>
        <div className="flex gap-8 mt-8">
          <div>
            <div className="text-emerald-400 text-sm">CURRENT QUEUE</div>
            <div className="text-8xl font-bold text-white">{position}</div>
          </div>
          <div>
            <div className="text-emerald-400 text-sm">EST. WAIT</div>
            <div className="text-8xl font-bold text-white">{eta} <span className="text-4xl">min</span></div>
          </div>
        </div>

        <button
          onClick={handleJoin}
          className="mt-12 w-full bg-sky-500 hover:bg-sky-600 py-8 text-2xl font-semibold rounded-3xl flex items-center justify-center gap-4"
        >
          <Users size={32} /> JOIN QUEUE NOW
        </button>

        <p className="text-center text-zinc-400 mt-8 text-sm">Live updates every 8 seconds (demo)</p>
      </div>
    </div>
  )
}