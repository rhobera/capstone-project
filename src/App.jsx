import { BrowserRouter as Router } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import Landing from './pages/Landing'
import Login from './pages/Login'

function App() {
  return (
    <Router>
      <AuthProvider>
        <Landing />
        {/* For now we only show Landing. 
            We will add full navigation after you confirm it runs */}
      </AuthProvider>
    </Router>
  )
}

export default App