import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const ApplyLoan = () => {
  const [loanAmount, setLoanAmount] = useState('')
  const [tenureMonths, setTenureMonths] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    // Get saved register data
    const savedData = localStorage.getItem('registerData')
    if (!savedData) {
      setError('Session expired. Please register again.')
      return
    }

    const registerData = JSON.parse(savedData)

    // Build final request
    const requestData = {
      ...registerData,
      loanAmount: parseFloat(loanAmount),
      tenureMonths: parseInt(tenureMonths),
    }

    setLoading(true)
    try {
      const response = await axios.post(
        'http://localhost:8080/api/loan/apply',
        requestData
      )
      // Save result and go to result page
      localStorage.setItem('loanResult', JSON.stringify(response.data))
      navigate('/result')
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#0A1628] flex items-center 
                    justify-center p-8">
      <div className="w-full max-w-lg">

        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 
                          bg-[#C9A84C]/10 border border-[#C9A84C]/30 
                          rounded-full px-4 py-2 mb-6">
            <div className="w-2 h-2 bg-[#C9A84C] rounded-full 
                            animate-pulse"/>
            <span className="text-[#C9A84C] text-sm">
              Final Step
            </span>
          </div>
          <h1 className="text-4xl font-bold text-white mb-3">
            Loan Details
          </h1>
          <p className="text-gray-400">
            Tell us how much you need and for how long
          </p>
        </div>

        {/* Card */}
        <div className="bg-[#1A2744] border border-[#2A3F6F] 
                        rounded-2xl p-8">

          {error && (
            <div className="bg-red-500/10 border border-red-500/20 
                            rounded-xl p-4 mb-6">
              <p className="text-red-400 text-sm">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Loan Amount */}
            <div>
              <label className="text-gray-300 text-sm 
                                font-medium mb-2 block">
                Loan Amount (₹)
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 
                                 -translate-y-1/2 text-[#C9A84C] 
                                 font-bold text-lg">₹</span>
                <input
                  type="number"
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(e.target.value)}
                  placeholder="500000"
                  min="10000"
                  max="5000000"
                  required
                  className="w-full bg-[#0A1628] border border-[#2A3F6F]
                             rounded-xl pl-10 pr-4 py-3.5 text-white
                             placeholder-gray-500
                             focus:outline-none focus:border-[#C9A84C]
                             transition-all"
                />
              </div>
              <p className="text-gray-500 text-xs mt-1">
                Min: ₹10,000 | Max: ₹50,00,000
              </p>
            </div>

            {/* Tenure */}
            <div>
              <label className="text-gray-300 text-sm 
                                font-medium mb-2 block">
                Tenure (Months)
              </label>
              <select
                value={tenureMonths}
                onChange={(e) => setTenureMonths(e.target.value)}
                required
                className="w-full bg-[#0A1628] border border-[#2A3F6F]
                           rounded-xl px-4 py-3.5 text-white
                           focus:outline-none focus:border-[#C9A84C]
                           transition-all">
                <option value="">Select tenure</option>
                <option value="12">12 months (1 year)</option>
                <option value="24">24 months (2 years)</option>
                <option value="36">36 months (3 years)</option>
                <option value="48">48 months (4 years)</option>
                <option value="60">60 months (5 years)</option>
                <option value="84">84 months (7 years)</option>
              </select>
            </div>

            {/* Info Box */}
            <div className="bg-[#0A1628] border border-[#2A3F6F] 
                            rounded-xl p-4">
              <p className="text-gray-400 text-sm text-center">
                🔒 Your application will be evaluated instantly
                using your CIBIL score and income profile.
                Interest rate: <span className="text-[#C9A84C] 
                font-semibold">12% per annum</span>
              </p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#C9A84C] hover:bg-[#B8960A]
                         disabled:opacity-50
                         text-[#0A1628] font-bold py-4 rounded-xl
                         transition-all duration-300 text-lg
                         shadow-lg shadow-[#C9A84C]/20">
              {loading ? (
                <span className="flex items-center 
                                 justify-center gap-3">
                  <span className="w-5 h-5 border-2 border-[#0A1628]
                                   border-t-transparent rounded-full 
                                   animate-spin"/>
                  Processing Application...
                </span>
              ) : 'Submit Application →'}
            </button>

          </form>
        </div>

        {/* Bottom note */}
        <p className="text-gray-500 text-center text-sm mt-6">
          By submitting, you agree to our terms and conditions.
          Your data is encrypted and secure.
        </p>

      </div>
    </div>
  )
}

export default ApplyLoan