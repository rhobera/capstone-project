import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Register from './pages/Register'
import Places from './pages/Places'
import PlaceDetail from './pages/PlaceDetail'
import CustomerDashboard from './pages/CustomerDashboard'
import StaffDashboard from './pages/StaffDashboard'
import MyTickets from './pages/MyTickets'

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/places" element={<Places />} />
          <Route path="/place/:id" element={<PlaceDetail />} />
          <Route path="/customer/dashboard" element={<CustomerDashboard />} />
          <Route path="/customer/my-tickets" element={<MyTickets />} />
          <Route path="/staff/dashboard" element={<StaffDashboard />} />
        </Routes>
      </AuthProvider>
    </Router>
  )
}

export default App