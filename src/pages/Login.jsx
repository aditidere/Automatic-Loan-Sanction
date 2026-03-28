import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await axios.post(
        'http://localhost:8080/api/auth/login',
        { email, password }
      )

      // Store token and user info
      localStorage.setItem('token', response.data.token)
      localStorage.setItem('userEmail', response.data.email)
      localStorage.setItem('userName', response.data.fullName)

      navigate('/home')

    } catch (err) {
      setError('Invalid email or password')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex">

      {/* Left Panel */}
      <div className="hidden lg:flex flex-1 relative overflow-hidden
                      flex-col justify-between p-12"
           style={{background: 
             'linear-gradient(135deg, #0A1628 0%, #0D1B2A 50%, #1a1a2e 100%)'}}>

        {/* Background grid pattern */}
        <div className="absolute inset-0 opacity-10"
             style={{
               backgroundImage: `linear-gradient(#C9A84C 1px, transparent 1px), 
                                 linear-gradient(90deg, #C9A84C 1px, transparent 1px)`,
               backgroundSize: '50px 50px'
             }}/>

        {/* Glowing orb */}
        <div className="absolute top-1/2 left-1/2 transform 
                        -translate-x-1/2 -translate-y-1/2 
                        w-96 h-96 rounded-full opacity-10"
             style={{background: 
               'radial-gradient(circle, #C9A84C, transparent)'}}/>

        {/* Logo */}
        <div className="relative flex items-center gap-3">
          <div className="w-10 h-10 bg-[#C9A84C] rounded-xl
                          flex items-center justify-center shadow-lg">
            <span className="text-[#0A1628] font-bold">TL</span>
          </div>
          <span className="text-white font-bold text-2xl">
            Trust<span className="text-[#C9A84C]">Line</span>
            <span className="text-gray-400 text-sm font-normal ml-2">
              Finance
            </span>
          </span>
        </div>

        {/* Center Content */}
        <div className="relative">
          <div className="inline-flex items-center gap-2
                          bg-[#C9A84C]/10 border border-[#C9A84C]/30
                          rounded-full px-4 py-2 mb-8">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"/>
            <span className="text-green-400 text-sm">System Online</span>
          </div>

          <h1 className="text-6xl font-bold text-white leading-tight mb-6">
            Welcome<br />
            Back to<br />
            <span className="text-[#C9A84C]">TrustLine.</span>
          </h1>

          <p className="text-gray-400 text-lg max-w-sm leading-relaxed">
            Your smart loan journey continues here.
            Fast decisions. Total transparency.
          </p>

          {/* Feature pills */}
          <div className="flex flex-wrap gap-3 mt-8">
            {['⚡ 2 sec decisions', '🔒 Bank-grade security',
              '📄 Instant PDF'].map((item) => (
              <span key={item}
                    className="bg-[#1A2744] border border-[#2A3F6F]
                               text-gray-300 text-sm px-4 py-2 rounded-full">
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Stats */}
        <div className="relative flex gap-8 pt-8 border-t border-[#2A3F6F]">
          {[
            { value: '50K+', label: 'Loans Processed' },
            { value: '2 sec', label: 'Avg Decision' },
            { value: '94%', label: 'Approval Rate' },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="text-[#C9A84C] text-2xl font-bold">
                {stat.value}
              </p>
              <p className="text-gray-400 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>

      </div>

      {/* Right Panel */}
      <div className="flex-1 flex items-center justify-center
                      bg-[#0A1628] p-8">
        <div className="w-full max-w-md">

          {/* Mobile Logo */}
          <div className="flex lg:hidden items-center gap-2 mb-8">
            <div className="w-8 h-8 bg-[#C9A84C] rounded-lg
                            flex items-center justify-center">
              <span className="text-[#0A1628] font-bold text-sm">TL</span>
            </div>
            <span className="text-white font-bold text-xl">
              Trust<span className="text-[#C9A84C]">Line</span>
            </span>
          </div>

          {/* Header */}
          <div className="mb-8">
            <h2 className="text-4xl font-bold text-white mb-2">Sign In</h2>
            <p className="text-gray-400">
              Enter your credentials to continue
            </p>
          </div>

          {/* Error */}
          {error && (
            <div className="bg-red-500/10 border border-red-500/20
                            rounded-xl p-4 mb-6">
              <p className="text-red-400 text-sm">{error}</p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-5">

            <div>
              <label className="text-gray-300 text-sm
                                font-medium mb-2 block">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="w-full bg-[#1A2744] border border-[#2A3F6F]
                           rounded-xl px-4 py-3.5 text-white
                           placeholder-gray-500
                           focus:outline-none focus:border-[#C9A84C]
                           focus:ring-1 focus:ring-[#C9A84C]/20
                           transition-all"
              />
            </div>

            <div>
              <label className="text-gray-300 text-sm
                                font-medium mb-2 block">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full bg-[#1A2744] border border-[#2A3F6F]
                             rounded-xl px-4 py-3.5 text-white
                             placeholder-gray-500 pr-12
                             focus:outline-none focus:border-[#C9A84C]
                             focus:ring-1 focus:ring-[#C9A84C]/20
                             transition-all"
                />
                <button type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2
                                   text-gray-400 hover:text-[#C9A84C]
                                   transition-colors text-sm">
                  {showPassword ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#C9A84C] hover:bg-[#B8960A]
                         disabled:opacity-50 disabled:cursor-not-allowed
                         text-[#0A1628] font-bold py-4 rounded-xl
                         transition-all duration-300 text-lg
                         shadow-lg shadow-[#C9A84C]/20">
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-5 h-5 border-2 border-[#0A1628]
                                   border-t-transparent rounded-full 
                                   animate-spin"/>
                  Signing in...
                </span>
              ) : 'Sign In →'}
            </button>

          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 border-t border-[#2A3F6F]"/>
            <span className="text-gray-500 text-sm">or</span>
            <div className="flex-1 border-t border-[#2A3F6F]"/>
          </div>

          {/* Register Link */}
          <p className="text-gray-400 text-center">
            Don't have an account?{' '}
            <Link to="/register"
                  className="text-[#C9A84C] hover:underline font-semibold">
              Create one here
            </Link>
          </p>

        </div>
      </div>

    </div>
  )
}

export default Login

