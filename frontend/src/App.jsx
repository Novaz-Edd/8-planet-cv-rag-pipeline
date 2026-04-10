import { useState, useRef, useEffect } from 'react'
import './App.css'

// Chat Overlay Component
function ChatOverlay({ isOpen, onClose, messages, chatInput, setChatInput, chatLoading, onSendMessage, chatMessagesEndRef }) {
  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div className="chat-overlay-backdrop" onClick={onClose} aria-hidden="true"></div>
      )}

      {/* Chat Window */}
      <div className={`chat-overlay-window ${isOpen ? 'open' : ''}`}>
        <div className="chat-overlay-header">
          <h3>Cosmic Chat</h3>
          <button
            className="chat-overlay-close"
            onClick={onClose}
            aria-label="Close Cosmic Chat"
          >
            ✕
          </button>
        </div>

        <div className="chat-overlay-messages">
          {messages.length === 0 && (
            <div className="chat-welcome">
              <div className="welcome-icon">🌌</div>
              <p>Ask me about the detected planet</p>
              <p className="welcome-hint">or any celestial object</p>
            </div>
          )}

          {messages.map((msg) => (
            <div key={msg.id} className={`message message-${msg.role}`}>
              <div className="message-content">
                <p>{msg.text}</p>
              </div>
            </div>
          ))}

          {chatLoading && (
            <div className="message message-ai">
              <div className="message-content">
                <div className="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <p className="typing-text">Uplinking to Local LLM...</p>
              </div>
            </div>
          )}

          <div ref={chatMessagesEndRef} />
        </div>

        <form className="chat-overlay-input-form" onSubmit={onSendMessage}>
          <input
            type="text"
            className="chat-overlay-input"
            placeholder="Ask me something..."
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            disabled={chatLoading}
          />
          <button
            type="submit"
            className="chat-overlay-send"
            disabled={chatLoading || !chatInput.trim()}
          >
            {chatLoading ? '●' : '⬆'}
          </button>
        </form>
      </div>
    </>
  )
}

function App() {
  const [image, setImage] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)
  const [dragActive, setDragActive] = useState(false)
  const fileInputRef = useRef(null)

  // Chat state
  const [messages, setMessages] = useState([])
  const [chatInput, setChatInput] = useState('')
  const [chatLoading, setChatLoading] = useState(false)
  const [isChatOpen, setIsChatOpen] = useState(false)
  const chatMessagesEndRef = useRef(null)

  // Auto-scroll to latest message
  useEffect(() => {
    chatMessagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, chatLoading])

  const handleImage = async (file) => {
    if (!file) return

    // Validate file is an image
    if (!file.type.startsWith('image/')) {
      setError('Please upload an image file')
      return
    }

    setError(null)
    setImage(file)
    
    // Create preview
    const reader = new FileReader()
    reader.onload = (e) => {
      setImagePreview(e.target.result)
    }
    reader.readAsDataURL(file)

    // Send to API
    await sendToAPI(file)
  }

  const sendToAPI = async (file) => {
    setLoading(true)
    setResult(null)
    
    try {
      const formData = new FormData()
      formData.append('file', file)

      const response = await fetch('http://127.0.0.1:8000/predict', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        throw new Error('API request failed')
      }

      const data = await response.json()
      setResult(data)
      setError(null)
    } catch (err) {
      setError(err.message || 'Failed to analyze image. Make sure the backend is running.')
      setResult(null)
    } finally {
      setLoading(false)
    }
  }

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleImage(e.dataTransfer.files[0])
    }
  }

  const handleClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileInputChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleImage(e.target.files[0])
    }
  }

  const resetUpload = () => {
    setImage(null)
    setImagePreview(null)
    setResult(null)
    setError(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleSendMessage = async (e) => {
    e.preventDefault()
    
    if (!chatInput.trim()) return

    // Add user message to chat
    const userMessage = {
      id: Date.now(),
      text: chatInput,
      role: 'user',
    }
    setMessages((prev) => [...prev, userMessage])
    setChatInput('')
    setChatLoading(true)

    try {
      const response = await fetch('http://127.0.0.1:8000/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          question: chatInput,
        }),
      })

      if (!response.ok) {
        throw new Error('Chat API request failed')
      }

      const data = await response.json()
      
      // Add AI response to chat
      const aiMessage = {
        id: Date.now() + 1,
        text: data.answer,
        role: 'ai',
      }
      setMessages((prev) => [...prev, aiMessage])
    } catch (err) {
      // Add error message to chat
      const errorMessage = {
        id: Date.now() + 1,
        text: 'Error: Unable to connect to the AI. Make sure the backend is running.',
        role: 'error',
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setChatLoading(false)
    }
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-content">
          <h1 className="header-title">Solar System CV-RAG Engine</h1>
          <p className="header-subtitle">AI-Powered Planetary Classification</p>
        </div>
        <div className="header-accent"></div>
      </header>

      <main className="main-content">
        <div className="main-wrapper">
          {/* Main Content Column */}
          {!imagePreview ? (
            <div className="upload-section">
              <div
                className={`dropzone ${dragActive ? 'active' : ''} ${loading ? 'disabled' : ''}`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                onClick={!loading ? handleClick : undefined}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileInputChange}
                  style={{ display: 'none' }}
                  disabled={loading}
                />

                <div className="dropzone-content">
                  {loading ? (
                    <>
                      <div className="spinner"></div>
                      <p className="analyzing-text">Analyzing image...</p>
                    </>
                  ) : (
                    <>
                      <div className="upload-icon">📡</div>
                      <h2>Drop your celestial image here</h2>
                      <p>or click to browse</p>
                      <p className="dropzone-hint">Supports: JPG, PNG, WebP</p>
                    </>
                  )}
                </div>
              </div>

              {error && (
                <div className="error-message">
                  <span>⚠️ {error}</span>
                </div>
              )}
            </div>
          ) : (
            <>
              <div className="analysis-container">
                {/* Left Column: Analysis Header + Image */}
                <div className="analysis-left">
                  <div className="analysis-header">
                    <h2>Analysis Result</h2>
                    <p>Planetary Classification</p>
                  </div>

                  <div className="image-panel">
                    <img src={imagePreview} alt="Uploaded" className="result-image" />
                  </div>
                </div>

                {/* Right Column: Identified Planet */}
                <div className="analysis-right">
                  {result && (
                    <div className="planet-card">
                      <div className="card-header">
                        <span className="card-label">Identified Planet</span>
                      </div>
                      <div className="planet-name">{result.planet}</div>
                      
                      <div className="confidence-section">
                        <div className="confidence-label">
                          <span>Confidence</span>
                          <span className="confidence-value">{result.confidence.toFixed(2)}%</span>
                        </div>
                        <div className="progress-bar-container">
                          <div 
                            className="progress-bar-fill" 
                            style={{ width: `${result.confidence}%` }}
                          ></div>
                        </div>
                      </div>

                      <button className="reset-button" onClick={resetUpload}>
                        Analyze Another
                      </button>
                    </div>
                  )}

                  {loading && (
                    <div className="planet-card loading-card">
                      <div className="spinner"></div>
                      <p>Processing analysis...</p>
                    </div>
                  )}

                  {error && (
                    <div className="planet-card error-card">
                      <span>⚠️</span>
                      <p>{error}</p>
                      <button className="reset-button" onClick={resetUpload}>
                        Try Again
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </main>

      {/* Floating Action Button */}
      <button
        className="fab"
        onClick={() => setIsChatOpen(!isChatOpen)}
        aria-label="Toggle Chatbot"
        aria-expanded={isChatOpen}
      >
        <span className="fab-icon">💬</span>
        <span className="fab-label">CHATBOT</span>
      </button>

      {/* Chat Overlay */}
      {isChatOpen && (
        <ChatOverlay
          isOpen={isChatOpen}
          onClose={() => setIsChatOpen(false)}
          messages={messages}
          chatInput={chatInput}
          setChatInput={setChatInput}
          chatLoading={chatLoading}
          onSendMessage={handleSendMessage}
          chatMessagesEndRef={chatMessagesEndRef}
        />
      )}

      <footer className="app-footer">
        <p>Solar System Classification Engine • Powered by YOLOv8</p>
      </footer>
    </div>
  )
}

export default App
