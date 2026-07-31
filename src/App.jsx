import { Routes, Route } from 'react-router-dom'
import { HomePage } from './pages/HomePage'
import { TripPage } from './pages/TripPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/trip/:tripId" element={<TripPage />} />
    </Routes>
  )
}

export default App
