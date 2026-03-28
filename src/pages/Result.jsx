import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Result = () => {
  const [result, setResult] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const data = localStorage.getItem('loanResult')
    if (!data) {
      navigate('/')
      return
    }
    setResult(JSON.parse(data))
  }, [])

  if (!result) return null

  const approved = result.status === 'APPROVED'

  return (
    <div className="min-h-screen bg-[#0A1628] py-12 px-6">
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="text-center mb-10">
          <div className={`inline-flex items-center justify-center 
                          w-20 h-20 rounded-full mb-6
                          ${approved 
                            ? 'bg-green-500/10 border-2 border-green-500' 
                            : 'bg-red-500/10 border-2 border-red-500'}`}>
            <span className="text-4xl">
              {approved ? '✓' : '✗'}
            </span>
          </div>

          <h1 className={`text-4xl font-bold mb-3
                          ${approved 
                            ? 'text-green-400' 
                            : 'text-red-400'}`}>
            Loan {approved ? 'Approved!' : 'Rejected'}
          </h1>

          <p className="text-gray-400 text-lg">
            {approved
              ? 'Congratulations! Your loan has been sanctioned.'
              : 'Unfortunately your application was not approved.'}
          </p>
        </div>

        {/* Main Card */}
        <div className={`bg-[#1A2744] rounded-2xl border p-8 mb-6
                        ${approved 
                          ? 'border-green-500/20' 
                          : 'border-red-500/20'}`}>

          {approved ? (
            <>
              {/* EMI Highlight */}
              <div className="bg-[#0A1628] rounded-xl p-6 mb-6 text-center">
                <p className="text-gray-400 text-sm mb-1">
                  Monthly EMI
                </p>
                <p className="text-[#C9A84C] text-5xl font-bold">
                  ₹{result.emiAmount?.toLocaleString('en-IN')}
                </p>
                <p className="text-gray-400 text-sm mt-1">
                  per month
                </p>
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                {[
                  { label: 'CIBIL Score', 
                    value: result.cibilScore },
                  { label: 'Risk Category', 
                    value: result.riskCategory },
                  { label: 'Interest Rate', 
                    value: '12% p.a.' },
                  { label: 'Status', 
                    value: result.status },
                  { label: 'Decision', 
                    value: result.reason },
                ].map((item) => (
                  <div key={item.label}
                       className="bg-[#0A1628] rounded-xl p-4">
                    <p className="text-gray-400 text-xs mb-1">
                      {item.label}
                    </p>
                    <p className="text-white font-semibold">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* AI Summary */}
              {result.aiSummary && (
                <div className="bg-[#0A1628] border border-[#C9A84C]/20 
                                rounded-xl p-6 mb-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-[#C9A84C]">🤖</span>
                    <p className="text-[#C9A84C] font-semibold text-sm">
                      AI Summary
                    </p>
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {result.aiSummary}
                  </p>
                </div>
              )}

              {/* Download PDF */}
              {result.pdfPath && (
                <div className="bg-[#0A1628] border border-[#2A3F6F] 
                                rounded-xl p-5 mb-4 
                                flex items-center justify-between">
                  <div>
                    <p className="text-white font-semibold">
                      Sanction Letter Ready
                    </p>
                    <p className="text-gray-400 text-sm">
                      Your official loan sanction letter is generated
                    </p>
                  </div>
                  <a href={`http://localhost:8080/api/loan/download?path=${encodeURIComponent(result.pdfPath)}`}
                     target="_blank"
                     rel="noreferrer"
                     className="bg-[#C9A84C] hover:bg-[#B8960A] 
                                text-[#0A1628] font-bold px-6 py-3 
                                rounded-xl transition-all">
                    Download PDF
                  </a>
                </div>
              )}
            </>
          ) : (
            /* Rejected */
            <div className="text-center py-8">
              <p className="text-gray-300 text-lg mb-4">
                Reason for rejection:
              </p>
              <p className="text-red-400 font-semibold text-xl mb-8">
                {result.reason}
              </p>
              <div className="bg-[#0A1628] rounded-xl p-6 text-left">
                <p className="text-[#C9A84C] font-semibold mb-3">
                  How to improve your chances:
                </p>
                <ul className="text-gray-400 space-y-2 text-sm">
                  <li>✓ Improve your CIBIL score above 700</li>
                  <li>✓ Reduce existing debts</li>
                  <li>✓ Apply for a lower loan amount</li>
                  <li>✓ Increase your monthly income</li>
                </ul>
              </div>
            </div>
          )}

        </div>

        {/* Bottom Buttons */}
        <div className="flex gap-4">
          <button
            onClick={() => {
              localStorage.removeItem('loanResult')
              localStorage.removeItem('registerData')
              navigate('/')
            }}
            className="flex-1 border border-[#2A3F6F] 
                       hover:border-[#C9A84C] text-white 
                       font-semibold py-4 rounded-xl 
                       transition-all">
            Back to Home
          </button>
          <button
            onClick={() => {
              localStorage.removeItem('loanResult')
              navigate('/apply')
            }}
            className="flex-1 bg-[#C9A84C] hover:bg-[#B8960A] 
                       text-[#0A1628] font-bold py-4 rounded-xl 
                       transition-all">
            Apply Again
          </button>
        </div>

      </div>
    </div>
  )
}

export default Result