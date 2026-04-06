// src/lib/api.js
export const mockPlaces = [
  {
    id: 1,
    name: "Commercial Bank of Ethiopia - Bole Branch",
    location: "Bole, Addis Ababa",
    type: "Bank",
    currentQueue: 8,
    avgWait: 12,
    status: "open"
  },
  {
    id: 2,
    name: "St. Paul Millennium Medical College Hospital",
    location: "Addis Ababa",
    type: "Hospital",
    currentQueue: 14,
    avgWait: 28,
    status: "open"
  },
  {
    id: 3,
    name: "Addis Ababa City Hall - Service Center",
    location: "Arada, Addis Ababa",
    type: "Government",
    currentQueue: 5,
    avgWait: 8,
    status: "open"
  }
]

export const getPlaces = async () => mockPlaces

export const joinQueue = async (placeId, service) => {
  return {
    ticketId: "Q-" + Math.floor(10000 + Math.random() * 90000),
    placeId,
    service,
    position: Math.floor(Math.random() * 15) + 1,
    eta: Math.floor(Math.random() * 25) + 5
  }
}