import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Register from './pages/Register'
import ApplyLoan from './pages/ApplyLoan'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/apply" element={<ApplyLoan />} />
        <Route path="/result" element={
          <div className="pt-20 text-white text-center">Result</div>} 
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App