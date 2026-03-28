import { Link, useNavigate } from 'react-router-dom'

const Navbar = () => {
  const navigate = useNavigate()
  const token = localStorage.getItem('token')
  const userName = localStorage.getItem('userName')

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('userEmail')
    localStorage.removeItem('userName')
    localStorage.removeItem('registerData')
    localStorage.removeItem('loanResult')
    navigate('/login')
  }

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#0A1628] 
                    border-b border-[#1A2744]">
      <div className="max-w-7xl mx-auto px-6 py-4 
                      flex justify-between items-center">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#C9A84C] rounded-lg 
                          flex items-center justify-center">
            <span className="text-[#0A1628] font-bold text-sm">TL</span>
          </div>
          <span className="text-white font-bold text-xl">
            Trust<span className="text-[#C9A84C]">Line</span>
          </span>
        </Link>

        {/* Nav Links */}
        <div className="flex items-center gap-8">
          <Link to="/"
            className="text-gray-300 hover:text-[#C9A84C] 
                       transition-colors text-sm font-medium">
            Home
          </Link>

          {token ? (
            // Logged in state
            <>
              <span className="text-gray-300 text-sm">
                👤 {userName || 'User'}
              </span>
              <Link to="/apply"
                className="bg-[#C9A84C] hover:bg-[#B8960A] 
                           text-[#0A1628] font-semibold px-5 py-2 
                           rounded-lg transition-colors text-sm">
                Apply Now
              </Link>
              <button
                onClick={handleLogout}
                className="text-gray-300 hover:text-red-400 
                           transition-colors text-sm font-medium">
                Logout
              </button>
            </>
          ) : (
            // Logged out state
            <>
              <Link to="/login"
                className="text-gray-300 hover:text-[#C9A84C] 
                           transition-colors text-sm font-medium">
                Login
              </Link>
              <Link to="/register"
                className="bg-[#C9A84C] hover:bg-[#B8960A] 
                           text-[#0A1628] font-semibold px-5 py-2 
                           rounded-lg transition-colors text-sm">
                Get Started
              </Link>
            </>
          )}
        </div>

      </div>
    </nav>
  )
}

export default Navbar