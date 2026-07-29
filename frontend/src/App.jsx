import { useState } from 'react'
import axios from 'axios'
import './index.css'

function App() {
  const [messages, setMessages] = useState([
    { role: 'bot', content: '您好！我是晓多AI智能客服，基于XPT大模型和Multi-Agent架构打造。请问有什么可以帮助您的？' }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  const stats = {
    responseTime: '<1s',
    accuracy: '98.5%',
    daily处理: '10万+',
   满意度: '99.2%'
  }

  const sendMessage = async () => {
    if (!input.trim() || loading) return
    
    const userMessage = { role: 'user', content: input }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setLoading(true)

    try {
      const response = await axios.post('/api/chat', {
        message: input
      })
      
      const botMessage = { 
        role: 'bot', 
        content: response.data.response 
      }
      setMessages(prev => [...prev, botMessage])
    } catch (error) {
      const errorMessage = { 
        role: 'bot', 
        content: '抱歉，服务暂时不可用，请稍后再试。' 
      }
      setMessages(prev => [...prev, errorMessage])
    }
    
    setLoading(false)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <div className="container">
      <header>
        <h1>晓多AI - 专业电商智能客服系统</h1>
        <p>基于AI多Agent架构 | 自研晓模型XPT | 电商场景深度优化</p>
      </header>

      <div className="main-content">
        <div className="card chat-section">
          <h2>智能对话体验</h2>
          <div className="chat-box">
            {messages.map((msg, index) => (
              <div key={index} className={`message ${msg.role}`}>
                {msg.content}
              </div>
            ))}
            {loading && (
              <div className="message bot">
                正在思考中...
              </div>
            )}
          </div>
          <div className="input-area">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="请输入您的问题..."
              disabled={loading}
            />
            <button onClick={sendMessage} disabled={loading}>
              发送
            </button>
          </div>
        </div>

        <div className="card stats-section">
          <h2>系统性能指标</h2>
          <div className="stats-grid">
            <div className="stat-item">
              <div className="number">{stats.responseTime}</div>
              <div className="label">平均响应时间</div>
            </div>
            <div className="stat-item">
              <div className="number">{stats.accuracy}</div>
              <div className="label">问题解决率</div>
            </div>
            <div className="stat-item">
              <div className="number">{stats.daily处理}</div>
              <div className="label">日处理咨询量</div>
            </div>
            <div className="stat-item">
              <div className="number">{stats.满意度}</div>
              <div className="label">客户满意度</div>
            </div>
          </div>
        </div>
      </div>

      <div className="features">
        <div className="feature-card">
          <h3>多Agent智能协作</h3>
          <p>基于Multi-Agent架构，协同处理复杂客服场景，自动分流与专家转接</p>
        </div>
        <div className="feature-card">
          <h3>晓模型XPT驱动</h3>
          <p>自研电商领域大模型，深度理解电商场景，精准回复各类咨询问题</p>
        </div>
        <div className="feature-card">
          <h3>全渠道覆盖</h3>
          <p>支持网页、APP、微信、抖音等多渠道接入，统一智能服务体验</p>
        </div>
      </div>

      <footer>
        <p>晓多AI · 让客服更智能 · © 2026</p>
      </footer>
    </div>
  )
}

export default App
