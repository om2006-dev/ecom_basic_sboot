import React, { useState, useRef, useEffect } from 'react';
import { chatApi } from '../api/chatApi';
import { useAuth } from '../context/AuthContext';

const ChatWidget = () => {
  const { isAuthenticated } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: 'Greetings Operative. I am ENIGMA AI. How can I assist with your hardware queries today?',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg = {
      sender: 'user',
      text: input.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    const promptText = input.trim();
    setInput('');
    setLoading(true);

    try {
      const res = await chatApi.sendMessage(promptText);
      const aiReply = {
        sender: 'ai',
        text: res.reply || 'Hardware telemetry received. Systems nominal.',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, aiReply]);
    } catch (err) {
      console.error('Chat error', err);
      let errorMsg = 'Telemetry communication failure. Please verify active authentication.';
      if (err.response) {
        if (err.response.status === 401 || err.response.status === 403) {
          errorMsg = 'Authentication session expired or invalid. Please log in again.';
        } else if (err.response.data && err.response.data.reply) {
          errorMsg = err.response.data.reply;
        } else if (err.response.data && err.response.data.message) {
          errorMsg = err.response.data.message;
        } else {
          errorMsg = `Server communication error (${err.response.status}). Please try again.`;
        }
      } else if (err.request) {
        errorMsg = 'Unable to reach backend server. Please verify backend service is running.';
      }
      const errorReply = {
        sender: 'ai',
        text: errorMsg,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorReply]);
    } finally {
      setLoading(false);
    }
  };

  // Only render if authenticated, because /api/chat requires JWT
  if (!isAuthenticated) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-surface-panel border border-border-subtle hover:border-primary-fixed-dim text-primary-fixed-dim p-4 rounded-full shadow-2xl flex items-center gap-2 emerald-glow transition-all hover:scale-105"
        >
          <span className="material-symbols-outlined text-[24px]">smart_toy</span>
          <span className="font-label-caps text-xs hidden md:inline text-primary">ENIGMA AI</span>
        </button>
      )}

      {isOpen && (
        <div className="w-[360px] sm:w-[400px] h-[520px] bg-surface-panel border border-border-subtle rounded-DEFAULT shadow-2xl flex flex-col overflow-hidden animate-fadeIn">
          {/* Header */}
          <div className="bg-surface-charcoal border-b border-border-subtle px-4 py-3 flex justify-between items-center">
            <div className="flex items-center gap-2.5">
              <div className="w-2.5 h-2.5 rounded-full bg-primary-fixed-dim animate-pulse"></div>
              <div>
                <h4 className="font-headline-md text-sm text-primary tracking-tight">ENIGMA AI SUPPORT</h4>
                <p className="font-mono text-[10px] text-text-muted">Gemini Neural Interface</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-text-muted hover:text-primary transition-colors p-1"
            >
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>
          </div>

          {/* Messages Feed */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 font-body-md text-xs">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] p-3 rounded-DEFAULT ${
                    msg.sender === 'user'
                      ? 'bg-primary-fixed-dim text-[#0a0a0a] font-medium'
                      : 'bg-surface-charcoal border border-border-subtle text-on-surface'
                  }`}
                >
                  <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                </div>
                <span className="font-mono text-[9px] text-text-muted mt-1 px-1">{msg.time}</span>
              </div>
            ))}
            {loading && (
              <div className="flex items-center gap-2 p-3 rounded-DEFAULT bg-surface-charcoal border border-border-subtle text-text-muted w-fit">
                <div className="w-2 h-2 rounded-full bg-primary-fixed-dim animate-bounce"></div>
                <div className="w-2 h-2 rounded-full bg-primary-fixed-dim animate-bounce [animation-delay:0.2s]"></div>
                <div className="w-2 h-2 rounded-full bg-primary-fixed-dim animate-bounce [animation-delay:0.4s]"></div>
                <span className="font-mono text-[10px]">Processing query...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Form */}
          <form onSubmit={handleSend} className="p-3 bg-surface-charcoal border-t border-border-subtle flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about gear, specs, telemetry..."
              className="flex-1 bg-surface-panel border border-border-subtle rounded px-3 py-2 text-xs font-mono text-primary focus:border-primary-fixed-dim outline-none transition-colors"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="btn-primary px-3 py-2 rounded text-xs flex items-center justify-center disabled:opacity-50"
            >
              <span className="material-symbols-outlined text-[16px]">send</span>
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default ChatWidget;
