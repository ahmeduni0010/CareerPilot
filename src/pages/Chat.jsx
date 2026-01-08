import { useState, useRef, useEffect } from 'react';
import { useLocation, useOutletContext } from 'react-router-dom';
import axios from 'axios';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const Chat = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingText, setLoadingText] = useState("Analyzing");
  const [activeChatId, setActiveChatId] = useState(null);
  const bottomRef = useRef(null);
  const location = useLocation();
  
  const { addToHistory } = useOutletContext();

  // Cycle loading text for better UX
  useEffect(() => {
    let interval;
    if (loading) {
      const phrases = ["Analyzing your request", "Researching industry trends", "Structuring career roadmap", "Finalizing response"];
      let i = 0;
      interval = setInterval(() => {
        setLoadingText(phrases[i % phrases.length]);
        i++;
      }, 2000);
    }
    return () => clearInterval(interval);
  }, [loading]);

  useEffect(() => {
    if (location.state?.chatData) {
      setMessages(location.state.chatData.messages);
      setActiveChatId(location.state.chatData.id);
    } 
    else if (location.state?.reset) {
      if (messages.length > 0) {
        const firstUserMsg = messages.find(m => m.role === 'user')?.text || "New Chat";
        const title = firstUserMsg.substring(0, 25) + (firstUserMsg.length > 25 ? "..." : "");
        addToHistory(title, messages, activeChatId);
      }
      setMessages([]);
      setActiveChatId(null);
    }
  }, [location.state]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const systemInstruction = { 
      role: 'system', 
      content: "You are CareerPilot, an expert career counselor. Format your responses using Markdown for clarity. Use bold headers (###), bullet points, and clear spacing between paragraphs. Never provide a single wall of text." 
    };

    const historyForAPI = messages.map(m => {
        const msgObj = {
            role: m.role === 'ai' ? 'assistant' : 'user',
            content: m.text
        };
        if (m.reasoning_details) {
            msgObj.reasoning_details = m.reasoning_details;
        }
        return msgObj;
    });

    const userMessage = { role: 'user', content: input };
    const newMsgs = [...messages, { role: 'user', text: input }];
    
    setMessages(newMsgs);
    setInput("");
    setLoading(true);

    try {
      const res = await axios.post(
        "https://openrouter.ai/api/v1/chat/completions",
        {
          model: "xiaomi/mimo-v2-flash:free",
          messages: [systemInstruction, ...historyForAPI, userMessage],
          reasoning: { enabled: true }
        },
        {
          headers: {
            "Authorization": `Bearer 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`,
            "Content-Type": "application/json"
          }
        }
      );

      const aiMessage = res.data.choices[0].message;

      setMessages([
        ...newMsgs, 
        { 
          role: 'ai', 
          text: aiMessage.content,
          reasoning_details: aiMessage.reasoning_details 
        }
      ]);
    } catch (err) {
      console.error("OpenRouter API Error:", err);
      setMessages([...newMsgs, { role: 'ai', text: "Error: Unable to reach CareerPilot. Please check your connection." }]);
    } finally {
      setLoading(false);
    }
  };

  const quickPrompt = (text) => setInput(text);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  return (
    <div className="chat-page-wrapper">
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      
      <main className="main-chat">
        <div className="chat-container">
          {messages.length === 0 ? (
            <div className="welcome-screen">
              <h1 className="gradient-text">Hello, Muhammad Ahmed</h1>
              <p style={{ color: '#94a3b8', fontSize: '1.2rem' }}>How can CareerPilot accelerate your career today?</p>
              
              <div className="welcome-grid">
                <div className="welcome-card" onClick={() => quickPrompt('Analyze my Resume')}>
                  <strong>Resume Analysis</strong><br />
                  <small>Get ATS-friendly suggestions</small>
                </div>
                <div className="welcome-card" onClick={() => quickPrompt('Mock Interview Preparation')}>
                  <strong>Interview Prep</strong><br />
                  <small>Practice industry specific questions</small>
                </div>
              </div>
            </div>
          ) : (
            <div className="messages-list">
              {messages.map((msg, i) => (
                <div key={i} className={`message-row ${msg.role}`}>
                  {msg.role === 'ai' && <div className="cp-avatar">CP</div>}
                  <div className={msg.role === 'user' ? 'user-bubble' : 'msg-bubble'}>
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                      {msg.text}
                    </ReactMarkdown>
                  </div>
                </div>
              ))}
              
              {loading && (
                <div className="message-row ai">
                  <div className="cp-avatar">CP</div>
                  <div className="msg-bubble loading-bubble">
                    <div className="loading-content">
                      <div className="pulse-dot"></div>
                      <span className="loading-text">{loadingText}...</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        <div className="input-area">
          <div className="input-box-wrapper">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="Ask CareerPilot anything..." 
              autoComplete="off" 
            />
            <button onClick={sendMessage} id="send-btn">
              <i className="fas fa-paper-plane"></i>
            </button>
          </div>
          <p className="footer-note">Powered by CareerPilot AI • 2026 Edition</p>
        </div>
      </main>

      <style>{`
        .chat-page-wrapper {
          --bg-deep: #080c14;
          --bg-card: #111827;
          --bg-bubble: #1f2937;
          --accent-orange: #f97316;
          --text-primary: #f8fafc;
          background-color: var(--bg-deep);
          color: var(--text-primary);
          height: 100vh;
          width: 100%;
          font-family: 'Inter', sans-serif;
          overflow: hidden;
        }

        .chat-container::-webkit-scrollbar { width: 6px; }
        .chat-container::-webkit-scrollbar-thumb { background: #1f2937; border-radius: 10px; }

        .main-chat { height: 100%; display: flex; flex-direction: column; width: 100%; }
        .chat-container { flex-grow: 1; overflow-y: auto; padding: 60px 20px; display: flex; flex-direction: column; align-items: center; }
        .messages-list { width: 100%; max-width: 850px; display: flex; flex-direction: column; }

        .welcome-screen { max-width: 800px; animation: fadeIn 0.5s ease; text-align: center; margin-top: 5vh; }
        .gradient-text { font-size: 3.5rem; font-weight: 800; background: linear-gradient(to right, var(--accent-orange), #fbbf24); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        
        .welcome-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 40px; }
        .welcome-card { background: var(--bg-card); padding: 30px; border-radius: 20px; border: 1px solid rgba(255,255,255,0.05); cursor: pointer; transition: 0.3s; text-align: left; }
        .welcome-card:hover { border-color: var(--accent-orange); transform: translateY(-5px); background: #1f2937; }

        .message-row { display: flex; gap: 12px; margin-bottom: 24px; width: 100%; align-items: flex-start; }
        .message-row.user { justify-content: flex-end; }
        
        .cp-avatar { width: 32px; height: 32px; border-radius: 8px; background: #1e293b; color: var(--accent-orange); display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 0.75rem; border: 1px solid rgba(249, 115, 22, 0.2); flex-shrink: 0; margin-top: 4px; }
        
        .user-bubble { background: var(--bg-bubble); padding: 12px 20px; border-radius: 18px 18px 4px 18px; max-width: 70%; font-size: 0.95rem; }
        
        /* Markdown Styling */
        .msg-bubble { background: var(--bg-bubble); padding: 16px 24px; border-radius: 4px 18px 18px 18px; max-width: 85%; font-size: 0.95rem; line-height: 1.6; }
        .msg-bubble h3 { color: var(--accent-orange); margin: 15px 0 10px 0; font-size: 1.1rem; }
        .msg-bubble p { margin-bottom: 12px; }
        .msg-bubble ul, .msg-bubble ol { margin-left: 20px; margin-bottom: 12px; }
        .msg-bubble li { margin-bottom: 6px; }

        /* Enhanced Loading State */
        .loading-bubble { min-width: 200px; display: flex; align-items: center; }
        .loading-content { display: flex; align-items: center; gap: 10px; }
        .pulse-dot { width: 8px; height: 8px; background: var(--accent-orange); border-radius: 50%; animation: pulse 1.5s infinite; }
        .loading-text { font-size: 0.85rem; color: #94a3b8; font-style: italic; }

        @keyframes pulse { 0% { transform: scale(0.8); opacity: 0.5; } 50% { transform: scale(1.2); opacity: 1; } 100% { transform: scale(0.8); opacity: 0.5; } }

        .input-area { padding: 20px 30px 40px; display: flex; flex-direction: column; align-items: center; }
        .input-box-wrapper { width: 100%; max-width: 850px; background: var(--bg-card); border: 1px solid rgba(255,255,255,0.1); border-radius: 24px; padding: 8px 20px; display: flex; align-items: center; }
        .input-box-wrapper input { flex-grow: 1; background: none; border: none; color: white; padding: 12px; outline: none; }
        #send-btn { color: var(--accent-orange); background: none; border: none; font-size: 1.3rem; cursor: pointer; }
        .footer-note { font-size: 0.7rem; color: #475569; margin-top: 15px; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  );
};

export default Chat;