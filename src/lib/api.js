import serverApi from '../Lib/api'

// lightweight mock fallback for places UI
const mockPlaces = [
  {
    id: 1,
    name: 'Commercial Bank of Ethiopia - Bole Branch',
    location: 'Bole, Addis Ababa',
    type: 'Bank',
    currentQueue: 8,
    avgWait: 12,
    status: 'open'
  },
  {
    id: 2,
    name: 'St. Paul Millennium Medical College Hospital',
    location: 'Addis Ababa',
    type: 'Hospital',
    currentQueue: 14,
    avgWait: 28,
    status: 'open'
  },
  {
    id: 3,
    name: 'Addis Ababa City Hall - Service Center',
    location: 'Arada, Addis Ababa',
    type: 'Government',
    currentQueue: 5,
    avgWait: 8,
    status: 'open'
  }
]

export async function getPlaces() {
  // Try backend services endpoint, otherwise return mock
  try {
    const services = await serverApi.request('/api/services/')
    // map service list to place-like objects (best-effort)
    return services.map(s => ({
      id: s.id,
      name: s.name,
      location: s.description || 'Unknown',
      type: 'Service',
      currentQueue: s.current_queue || 0,
      avgWait: s.avg_service_time || 10,
      status: s.is_active ? 'open' : 'closed'
    }))
  } catch (e) {
    return mockPlaces
  }
}

// Backwards-compatible joinQueue(placeId, serviceName)
export async function joinQueue(placeId, service) {
  // backend expects service_id; best-effort: use placeId as service_id
  try {
    const res = await serverApi.joinQueue(placeId)
    // backend returns { message, queue_id, position, estimated_wait_time, status }
    return {
      ticketId: `Q-${res.queue_id}`,
      placeId,
      service,
      position: res.position,
      eta: res.estimated_wait_time || 0,
      status: res.status
    }
  } catch (e) {
    // fallback mock
    return {
      ticketId: 'Q-' + Math.floor(10000 + Math.random() * 90000),
      placeId,
      service,
      position: Math.floor(Math.random() * 15) + 1,
      eta: Math.floor(Math.random() * 25) + 5
    }
  }
}

export default {
  getPlaces,
  joinQueue
}
