import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'

const Landing = () => {
  return (
    <div className="min-h-screen bg-[#0A1628]">
      <Navbar />

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-6 pt-36 pb-20">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Left - Text */}
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 bg-[#1A2744] 
                            border border-[#C9A84C] rounded-full px-4 py-2 mb-6">
              <div className="w-2 h-2 bg-[#C9A84C] rounded-full animate-pulse"></div>
              <span className="text-[#C9A84C] text-sm font-medium">
                AI-Powered Loan Decisions
              </span>
            </div>

            <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Smart Loans.{' '}
              <span className="text-[#C9A84C]">Instant</span>{' '}
              Decisions.{' '}
              <span className="text-[#C9A84C]">Total</span> Trust.
            </h1>

            <p className="text-gray-400 text-lg leading-relaxed mb-10 max-w-xl">
              TrustLine Finance uses intelligent automation to evaluate 
              your loan application in seconds. No paperwork. No waiting. 
              Just fast, fair, and transparent decisions.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/register"
                className="bg-[#C9A84C] hover:bg-[#B8960A] text-[#0A1628] 
                           font-bold px-8 py-4 rounded-xl text-center 
                           transition-all duration-300 text-lg">
                Apply for Loan →
              </Link>
              <Link to="/login"
                className="border border-[#2A3F6F] hover:border-[#C9A84C] 
                           text-white px-8 py-4 rounded-xl text-center 
                           transition-all duration-300 text-lg">
                Login to Account
              </Link>
            </div>
          </div>

          {/* Right - Stats Card */}
          <div className="flex-1 w-full">
            <div className="bg-[#1A2744] border border-[#2A3F6F] 
                            rounded-2xl p-8">
              
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="bg-[#0A1628] rounded-xl p-5">
                  <p className="text-gray-400 text-sm mb-1">Avg. Decision Time</p>
                  <p className="text-[#C9A84C] text-3xl font-bold">2 sec</p>
                </div>
                <div className="bg-[#0A1628] rounded-xl p-5">
                  <p className="text-gray-400 text-sm mb-1">Loans Processed</p>
                  <p className="text-[#C9A84C] text-3xl font-bold">50K+</p>
                </div>
                <div className="bg-[#0A1628] rounded-xl p-5">
                  <p className="text-gray-400 text-sm mb-1">Approval Rate</p>
                  <p className="text-[#C9A84C] text-3xl font-bold">94%</p>
                </div>
                <div className="bg-[#0A1628] rounded-xl p-5">
                  <p className="text-gray-400 text-sm mb-1">Max Loan Amount</p>
                  <p className="text-[#C9A84C] text-3xl font-bold">₹50L</p>
                </div>
              </div>

              {/* Status indicator */}
              <div className="bg-[#0A1628] rounded-xl p-5 
                              border border-green-500/20">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-green-500 
                                  rounded-full animate-pulse"></div>
                  <div>
                    <p className="text-white font-semibold">
                      Loan Sanctioned ✓
                    </p>
                    <p className="text-gray-400 text-sm">
                      EMI: ₹11,122/month • 60 months
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-6 py-20 
                      border-t border-[#1A2744]">
        <h2 className="text-3xl font-bold text-white text-center mb-4">
          Why Choose TrustLine?
        </h2>
        <p className="text-gray-400 text-center mb-12">
          Built for speed, fairness, and transparency
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="bg-[#1A2744] border border-[#2A3F6F] 
                          rounded-2xl p-6 hover:border-[#C9A84C] 
                          transition-all duration-300">
            <div className="w-12 h-12 bg-[#C9A84C]/10 rounded-xl 
                            flex items-center justify-center mb-4">
              <span className="text-2xl">⚡</span>
            </div>
            <h3 className="text-white font-bold text-xl mb-2">
              Instant Decision
            </h3>
            <p className="text-gray-400">
              Our AI-powered engine evaluates your application 
              in under 2 seconds. No more waiting days for approval.
            </p>
          </div>

          <div className="bg-[#1A2744] border border-[#2A3F6F] 
                          rounded-2xl p-6 hover:border-[#C9A84C] 
                          transition-all duration-300">
            <div className="w-12 h-12 bg-[#C9A84C]/10 rounded-xl 
                            flex items-center justify-center mb-4">
              <span className="text-2xl">🔒</span>
            </div>
            <h3 className="text-white font-bold text-xl mb-2">
              Secure & Private
            </h3>
            <p className="text-gray-400">
              Your PAN and Aadhaar data is encrypted and never 
              shared. Bank-grade security on every transaction.
            </p>
          </div>

          <div className="bg-[#1A2744] border border-[#2A3F6F] 
                          rounded-2xl p-6 hover:border-[#C9A84C] 
                          transition-all duration-300">
            <div className="w-12 h-12 bg-[#C9A84C]/10 rounded-xl 
                            flex items-center justify-center mb-4">
              <span className="text-2xl">📄</span>
            </div>
            <h3 className="text-white font-bold text-xl mb-2">
              Auto Documentation
            </h3>
            <p className="text-gray-400">
              Approved? Your sanction letter is generated instantly 
              and ready to download as a professional PDF.
            </p>
          </div>

        </div>
      </div>

    </div>
  )
}

export default Landing