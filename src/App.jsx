import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Register from './pages/Register'
import ApplyLoan from './pages/ApplyLoan'
import Result from './pages/Result'
import PrivateRoute from './components/PrivateRoute'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/home" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/apply" element={<ApplyLoan />} />
        <Route path="/result" element={<Result />} />
        <Route path="/apply" element={<PrivateRoute><ApplyLoan /></PrivateRoute>} />
<Route path="/result" element={<PrivateRoute><Result /></PrivateRoute>} />
<Route path="/home" element={<PrivateRoute><Landing /></PrivateRoute>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App