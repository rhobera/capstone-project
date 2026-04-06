import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getPlaces } from '../lib/api'
import { MapPin } from 'lucide-react'

export default function Places() {
  const [places, setPlaces] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    getPlaces().then(setPlaces)
  }, [])

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Places Near You</h1>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {places.map(place => (
            <div
              key={place.id}
              onClick={() => navigate(`/place/${place.id}`)}
              className="bg-zinc-900 border border-zinc-700 rounded-3xl p-6 hover:border-sky-400 cursor-pointer transition"
            >
              <div className="flex justify-between">
                <div>
                  <span className="text-sky-400 text-sm font-medium">{place.type}</span>
                  <h3 className="text-xl font-semibold mt-1">{place.name}</h3>
                  <p className="text-zinc-400 flex items-center gap-1 mt-2">
                    <MapPin size={16} /> {place.location}
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-4xl font-bold text-emerald-400">{place.currentQueue}</div>
                  <div className="text-xs text-zinc-400">in queue</div>
                  <div className="text-sm mt-4 text-white">{place.avgWait} min wait</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}