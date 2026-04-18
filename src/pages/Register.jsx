import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
const Register = () => {
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    panNumber: '',
    aadhaarNumber: '',
    monthlyIncome: '',
    incomeSource: 'SALARIED'
  })

  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  // Validate Step 1
  const validateStep1 = () => {
    const newErrors = {}
    if (!formData.fullName.trim()) 
      newErrors.fullName = 'Full name is required'
    if (!formData.email.trim()) 
      newErrors.email = 'Email is required'
    if (!formData.password || formData.password.length < 6)
      newErrors.password = 'Password must be at least 6 characters'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // Validate Step 2
  const validateStep2 = () => {
    const newErrors = {}
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/
    const aadhaarRegex = /^[0-9]{12}$/

    if (!panRegex.test(formData.panNumber))
      newErrors.panNumber = 'Invalid PAN format (e.g. ABCDE1234F)'
    if (!aadhaarRegex.test(formData.aadhaarNumber))
      newErrors.aadhaarNumber = 'Aadhaar must be exactly 12 digits'
    if (!formData.monthlyIncome || formData.monthlyIncome <= 0)
      newErrors.monthlyIncome = 'Enter valid monthly income'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNext = () => {
    if (validateStep1()) setStep(2)
  }
const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validateStep2()) return

    setLoading(true)
    try {
      await axios.post('http://localhost:8080/api/auth/register', formData)
      localStorage.setItem('registerData', JSON.stringify(formData)) // keep this for ApplyLoan page
      navigate('/login')
    } catch (err) {
      setErrors({ general: err.response?.data?.message || 'Registration failed' })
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

        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-10"
             style={{
               backgroundImage: `linear-gradient(#C9A84C 1px, transparent 1px),
                                 linear-gradient(90deg, #C9A84C 1px, transparent 1px)`,
               backgroundSize: '50px 50px'
             }}/>

        {/* Glow orb */}
        <div className="absolute top-1/2 left-1/2 transform 
                        -translate-x-1/2 -translate-y-1/2 
                        w-96 h-96 rounded-full opacity-10"
             style={{background: 
               'radial-gradient(circle, #C9A84C, transparent)'}}/>

        {/* Logo */}
        <div className="relative flex items-center gap-3">
          <div className="w-10 h-10 bg-[#C9A84C] rounded-xl
                          flex items-center justify-center">
            <span className="text-[#0A1628] font-bold">TL</span>
          </div>
          <span className="text-white font-bold text-2xl">
            Trust<span className="text-[#C9A84C]">Line</span>
            <span className="text-gray-400 text-sm font-normal ml-2">
              Finance
            </span>
          </span>
        </div>

        {/* Center */}
        <div className="relative">
          <div className="inline-flex items-center gap-2 
                          bg-[#C9A84C]/10 border border-[#C9A84C]/30 
                          rounded-full px-4 py-2 mb-8">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"/>
            <span className="text-green-400 text-sm">
              Free Registration
            </span>
          </div>

          <h1 className="text-5xl font-bold text-white leading-tight mb-6">
            Start Your<br />
            Loan Journey<br />
            <span className="text-[#C9A84C]">Today.</span>
          </h1>

          <p className="text-gray-400 text-lg max-w-sm leading-relaxed">
            Register in 2 simple steps. Get instant loan decisions 
            powered by intelligent automation.
          </p>

          {/* Steps indicator */}
          <div className="mt-10 space-y-4">
            {[
              { num: '01', title: 'Personal Details', 
                desc: 'Name, email and password' },
              { num: '02', title: 'Identity & Income', 
                desc: 'PAN, Aadhaar and income info' },
            ].map((s, i) => (
              <div key={i} 
                   className={`flex items-center gap-4 p-4 rounded-xl
                               transition-all duration-300
                               ${step === i + 1 
                                 ? 'bg-[#C9A84C]/10 border border-[#C9A84C]/30' 
                                 : 'opacity-40'}`}>
                <span className={`text-2xl font-bold
                                  ${step === i + 1 
                                    ? 'text-[#C9A84C]' 
                                    : 'text-gray-500'}`}>
                  {s.num}
                </span>
                <div>
                  <p className="text-white font-semibold">{s.title}</p>
                  <p className="text-gray-400 text-sm">{s.desc}</p>
                </div>
                {step > i + 1 && (
                  <span className="ml-auto text-green-400 text-xl">✓</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="relative flex gap-8 pt-8 border-t border-[#2A3F6F]">
          {[
            { value: '50K+', label: 'Users Registered' },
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

    {/* ADD THIS HERE: */}
    {errors.general && (
      <div className="bg-red-500/10 border border-red-500/20 
                      rounded-xl p-4 mb-6">
        <p className="text-red-400 text-sm">{errors.general}</p>
      </div>
    )}

    {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-400 text-sm">
                Step {step} of 2
              </span>
              <span className="text-[#C9A84C] text-sm font-medium">
                {step === 1 ? 'Personal Info' : 'Identity & Income'}
              </span>
            </div>
            <div className="w-full bg-[#1A2744] rounded-full h-1.5">
              <div className="bg-[#C9A84C] h-1.5 rounded-full 
                              transition-all duration-500"
                   style={{width: step === 1 ? '50%' : '100%'}}/>
            </div>
          </div>

          {/* Header */}
          <div className="mb-8">
            <h2 className="text-4xl font-bold text-white mb-2">
              {step === 1 ? 'Create Account' : 'Verify Identity'}
            </h2>
            <p className="text-gray-400">
              {step === 1 
                ? 'Start with your basic information'
                : 'We need to verify your identity and income'}
            </p>
          </div>

          {/* STEP 1 */}
          {step === 1 && (
            <div className="space-y-5">

              <div>
                <label className="text-gray-300 text-sm 
                                  font-medium mb-2 block">
                  Full Name
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Aditi Dere"
                  className={`w-full bg-[#1A2744] border rounded-xl 
                             px-4 py-3.5 text-white placeholder-gray-500
                             focus:outline-none focus:border-[#C9A84C]
                             transition-all
                             ${errors.fullName 
                               ? 'border-red-500' 
                               : 'border-[#2A3F6F]'}`}
                />
                {errors.fullName && (
                  <p className="text-red-400 text-xs mt-1">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label className="text-gray-300 text-sm 
                                  font-medium mb-2 block">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className={`w-full bg-[#1A2744] border rounded-xl 
                             px-4 py-3.5 text-white placeholder-gray-500
                             focus:outline-none focus:border-[#C9A84C]
                             transition-all
                             ${errors.email 
                               ? 'border-red-500' 
                               : 'border-[#2A3F6F]'}`}
                />
                {errors.email && (
                  <p className="text-red-400 text-xs mt-1">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label className="text-gray-300 text-sm 
                                  font-medium mb-2 block">
                  Password
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Min 6 characters"
                  className={`w-full bg-[#1A2744] border rounded-xl 
                             px-4 py-3.5 text-white placeholder-gray-500
                             focus:outline-none focus:border-[#C9A84C]
                             transition-all
                             ${errors.password 
                               ? 'border-red-500' 
                               : 'border-[#2A3F6F]'}`}
                />
                {errors.password && (
                  <p className="text-red-400 text-xs mt-1">
                    {errors.password}
                  </p>
                )}
              </div>

              <button
                onClick={handleNext}
                className="w-full bg-[#C9A84C] hover:bg-[#B8960A]
                           text-[#0A1628] font-bold py-4 rounded-xl
                           transition-all duration-300 text-lg
                           shadow-lg shadow-[#C9A84C]/20">
                Continue →
              </button>

              <p className="text-gray-400 text-center">
                Already have an account?{' '}
                <Link to="/login"
                      className="text-[#C9A84C] hover:underline 
                                 font-semibold">
                  Sign in
                </Link>
              </p>

            </div>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <form onSubmit={handleSubmit} className="space-y-5">

              <div>
                <label className="text-gray-300 text-sm 
                                  font-medium mb-2 block">
                  PAN Number
                </label>
                <input
                  type="text"
                  name="panNumber"
                  value={formData.panNumber}
                  onChange={(e) => {
                    e.target.value = e.target.value.toUpperCase()
                    handleChange(e)
                  }}
                  placeholder="ABCDE1234F"
                  maxLength={10}
                  className={`w-full bg-[#1A2744] border rounded-xl 
                             px-4 py-3.5 text-white placeholder-gray-500
                             focus:outline-none focus:border-[#C9A84C]
                             transition-all tracking-widest
                             ${errors.panNumber 
                               ? 'border-red-500' 
                               : 'border-[#2A3F6F]'}`}
                />
                {errors.panNumber && (
                  <p className="text-red-400 text-xs mt-1">
                    {errors.panNumber}
                  </p>
                )}
              </div>

              <div>
                <label className="text-gray-300 text-sm 
                                  font-medium mb-2 block">
                  Aadhaar Number
                </label>
                <input
                  type="text"
                  name="aadhaarNumber"
                  value={formData.aadhaarNumber}
                  onChange={handleChange}
                  placeholder="12 digit Aadhaar number"
                  maxLength={12}
                  className={`w-full bg-[#1A2744] border rounded-xl 
                             px-4 py-3.5 text-white placeholder-gray-500
                             focus:outline-none focus:border-[#C9A84C]
                             transition-all
                             ${errors.aadhaarNumber 
                               ? 'border-red-500' 
                               : 'border-[#2A3F6F]'}`}
                />
                {errors.aadhaarNumber && (
                  <p className="text-red-400 text-xs mt-1">
                    {errors.aadhaarNumber}
                  </p>
                )}
              </div>

              <div>
                <label className="text-gray-300 text-sm 
                                  font-medium mb-2 block">
                  Monthly Income (₹)
                </label>
                <input
                  type="number"
                  name="monthlyIncome"
                  value={formData.monthlyIncome}
                  onChange={handleChange}
                  placeholder="e.g. 50000"
                  className={`w-full bg-[#1A2744] border rounded-xl 
                             px-4 py-3.5 text-white placeholder-gray-500
                             focus:outline-none focus:border-[#C9A84C]
                             transition-all
                             ${errors.monthlyIncome 
                               ? 'border-red-500' 
                               : 'border-[#2A3F6F]'}`}
                />
                {errors.monthlyIncome && (
                  <p className="text-red-400 text-xs mt-1">
                    {errors.monthlyIncome}
                  </p>
                )}
              </div>

              <div>
                <label className="text-gray-300 text-sm 
                                  font-medium mb-2 block">
                  Income Source
                </label>
                <select
                  name="incomeSource"
                  value={formData.incomeSource}
                  onChange={handleChange}
                  className="w-full bg-[#1A2744] border border-[#2A3F6F] 
                             rounded-xl px-4 py-3.5 text-white
                             focus:outline-none focus:border-[#C9A84C]
                             transition-all">
                  <option value="SALARIED">Salaried</option>
                  <option value="SELF_EMPLOYED">Self Employed</option>
                </select>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="flex-1 border border-[#2A3F6F] 
                             hover:border-[#C9A84C]
                             text-white font-bold py-4 rounded-xl
                             transition-all duration-300">
                  ← Back
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-2 flex-1 bg-[#C9A84C] hover:bg-[#B8960A]
                             disabled:opacity-50
                             text-[#0A1628] font-bold py-4 rounded-xl
                             transition-all duration-300
                             shadow-lg shadow-[#C9A84C]/20">
                  {loading ? (
                    <span className="flex items-center 
                                     justify-center gap-2">
                      <span className="w-5 h-5 border-2 
                                       border-[#0A1628] 
                                       border-t-transparent 
                                       rounded-full animate-spin"/>
                      Saving...
                    </span>
                  ) : 'Complete Registration →'}
                </button>
              </div>

            </form>
          )}

        </div>
      </div>

    </div>
  )
}

export default Register