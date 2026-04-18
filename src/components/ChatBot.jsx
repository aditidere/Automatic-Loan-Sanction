import { useState, useRef, useEffect } from 'react'
import axios from 'axios'

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Hi! I\'m TrustLine\'s loan assistant. Ask me anything about eligibility, EMI, or how to apply. 💬'
    }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef(null)

  // Auto-scroll to latest message
  useEffect(() => {
    if (isOpen) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages, isOpen])

  const sendMessage = async () => {
    const trimmed = input.trim()
    if (!trimmed || loading) return

    // Add user message to UI immediately
    const userMsg = { role: 'user', content: trimmed }
    const updatedMessages = [...messages, userMsg]
    setMessages(updatedMessages)
    setInput('')
    setLoading(true)

    try {
      // Build history — exclude the first greeting message
      const history = updatedMessages.slice(1, -1).map(m => ({
        role: m.role,
        content: m.content
      }))

      const response = await axios.post(
        'http://localhost:8080/api/chat/ai',
        {
          message: trimmed,
          history: history
        }
      )

      setMessages(prev => [
        ...prev,
        { role: 'assistant', content: response.data.reply }
      ])
    } catch (err) {
      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content: 'Sorry, I\'m having trouble right now. Please try again.'
        }
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <>
      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50
                        w-[350px] h-[480px]
                        bg-[#1A2744] border border-[#2A3F6F]
                        rounded-2xl shadow-2xl shadow-black/50
                        flex flex-col overflow-hidden">

          {/* Header */}
          <div className="flex items-center justify-between
                          px-5 py-4 border-b border-[#2A3F6F]
                          bg-[#0A1628]">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-[#C9A84C]/20 rounded-full
                              flex items-center justify-center">
                <span className="text-lg">🏦</span>
              </div>
              <div>
                <p className="text-white font-semibold text-sm">
                  TrustLine Assistant
                </p>
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 bg-green-500 
                                  rounded-full animate-pulse"/>
                  <p className="text-green-400 text-xs">Online</p>
                </div>
              </div>
            </div>
           {/* Replace the entire floating button at the bottom with this: */}
<button
  onClick={() => setIsOpen(prev => !prev)}
  className="fixed bottom-6 right-6 z-50
             w-16 h-16 rounded-full
             flex items-center justify-center
             transition-all duration-300 hover:scale-110"
  style={{
    background: 'linear-gradient(135deg, #C9A84C, #FFD700)',
    boxShadow: '0 0 0 0 rgba(201,168,76,0.7)',
    animation: isOpen ? 'none' : 'pulse-ring 2s infinite'
  }}>

  {/* Pulsing ring — add this style tag once in your index.css or App.css */}
  {isOpen ? (
    <svg width="24" height="24" viewBox="0 0 24 24"
         fill="none" stroke="#0A1628" strokeWidth="2.5"
         strokeLinecap="round">
      <line x1="18" y1="6" x2="6" y2="18"/>
      <line x1="6" y1="6" x2="18" y2="18"/>
    </svg>
  ) : (
    <div className="flex flex-col items-center justify-center gap-0.5">
      <svg width="24" height="24" viewBox="0 0 24 24"
           fill="none" stroke="#0A1628" strokeWidth="2"
           strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
      </svg>
      <span style={{
        fontSize: '8px', 
        fontWeight: '800', 
        color: '#0A1628',
        letterSpacing: '0.5px'
      }}>ASK AI</span>
    </div>
  )}
</button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 
                          space-y-3 scrollbar-thin 
                          scrollbar-thumb-[#2A3F6F]">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.role === 'user' 
                  ? 'justify-end' 
                  : 'justify-start'}`}>
                <div
                  className={`max-w-[80%] px-4 py-2.5 rounded-2xl 
                               text-sm leading-relaxed
                    ${msg.role === 'user'
                      ? 'bg-[#C9A84C] text-[#0A1628] font-medium rounded-br-sm'
                      : 'bg-[#0A1628] text-gray-300 border border-[#2A3F6F] rounded-bl-sm'
                    }`}>
                  {msg.content}
                </div>
              </div>
            ))}

            {/* Loading dots */}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-[#0A1628] border border-[#2A3F6F]
                                px-4 py-3 rounded-2xl rounded-bl-sm">
                  <div className="flex gap-1 items-center">
                    <div className="w-1.5 h-1.5 bg-[#C9A84C] rounded-full
                                    animate-bounce [animation-delay:0ms]"/>
                    <div className="w-1.5 h-1.5 bg-[#C9A84C] rounded-full
                                    animate-bounce [animation-delay:150ms]"/>
                    <div className="w-1.5 h-1.5 bg-[#C9A84C] rounded-full
                                    animate-bounce [animation-delay:300ms]"/>
                  </div>
                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div className="px-4 py-3 border-t border-[#2A3F6F]
                          bg-[#0A1628]">
            <div className="flex gap-2 items-center">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about loans, EMI, eligibility..."
                disabled={loading}
                className="flex-1 bg-[#1A2744] border border-[#2A3F6F]
                           rounded-xl px-4 py-2.5 text-white text-sm
                           placeholder-gray-500
                           focus:outline-none focus:border-[#C9A84C]
                           disabled:opacity-50 transition-all"
              />
              <button
                onClick={sendMessage}
                disabled={loading || !input.trim()}
                className="w-10 h-10 bg-[#C9A84C] hover:bg-[#B8960A]
                           disabled:opacity-40 disabled:cursor-not-allowed
                           rounded-xl flex items-center justify-center
                           transition-all flex-shrink-0">
                <svg width="16" height="16" viewBox="0 0 24 24" 
                     fill="none" stroke="#0A1628" strokeWidth="2.5"
                     strokeLinecap="round" strokeLinejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13"/>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                </svg>
              </button>
            </div>
            <p className="text-gray-600 text-xs text-center mt-2">
              Press Enter to send
            </p>
          </div>

        </div>
      )}

      {/* Floating Button */}
     {/* Floating Button */}
<button
  onClick={() => setIsOpen(prev => !prev)}
  className="fixed bottom-6 right-6 z-50
             w-16 h-16 rounded-full
             flex flex-col items-center justify-center gap-0.5
             transition-all duration-300 hover:scale-110"
  style={{
    background: 'linear-gradient(135deg, #C9A84C 0%, #FFD700 100%)',
    boxShadow: isOpen 
      ? '0 4px 20px rgba(201,168,76,0.5)' 
      : '0 0 0 0 rgba(201,168,76,0.7)',
    animation: isOpen ? 'none' : 'pulse-ring 2s infinite'
  }}>
  {isOpen ? (
    <span style={{ fontSize: '22px' }}>✕</span>
  ) : (
    <>
      <span style={{ fontSize: '26px', lineHeight: 1 }}>🤖</span>
      <span style={{
        fontSize: '7px',
        fontWeight: '900',
        color: '#0A1628',
        letterSpacing: '1px'
      }}>ASK AI</span>
    </>
  )}
</button>
    </>
  )
}

export default ChatBot