"use client";
import { useState, useRef, useEffect } from 'react';

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hi! I'm Shraddha's AI Assistant. How can I help you today?", isBot: true }
  ]);
  
  const presetQuestions = [
    "What is your tech stack?",
    "Are you looking for opportunities?",
    "Tell me about your experience."
  ];

  const handleQuestionClick = (question) => {
    setMessages(prev => [...prev, { text: question, isBot: false }]);
    
    setTimeout(() => {
      let botResponse = "That's a great question! Feel free to connect via the contact form.";
      if (question === presetQuestions[0]) {
        botResponse = "I specialize in backend development with Python, FastAPI, and PostgreSQL. I also work with Java, MySQL, and frontend technologies like Next.js, HTML, and CSS.";
      } else if (question === presetQuestions[1]) {
        botResponse = "Yes, I am currently available for internships and full-time opportunities in backend and full-stack development!";
      } else if (question === presetQuestions[2]) {
        botResponse = "I am currently a Backend Developer Intern at Application Square Infotech, where I build RESTful APIs and integrate PostgreSQL databases.";
      }
      setMessages(prev => [...prev, { text: botResponse, isBot: true }]);
    }, 600);
  };

  const messagesEndRef = useRef(null);
  
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  return (
    <div style={{ position: 'fixed', bottom: '30px', right: '30px', zIndex: 9999 }}>
      <style>{`
        @keyframes floatBot {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
          100% { transform: translateY(0px); }
        }
        @keyframes botGlow {
          0% { box-shadow: 0 0 10px rgba(6, 182, 212, 0.4); }
          50% { box-shadow: 0 0 20px rgba(124, 58, 237, 0.6); }
          100% { box-shadow: 0 0 10px rgba(6, 182, 212, 0.4); }
        }
        .chat-container::-webkit-scrollbar {
          width: 4px;
        }
        .chat-container::-webkit-scrollbar-track {
          background: rgba(12, 15, 30, 0.8);
        }
        .chat-container::-webkit-scrollbar-thumb {
          background: #7c3aed;
          border-radius: 2px;
        }
      `}</style>

      {/* Chat Window */}
      {isOpen && (
        <div style={{
          width: '320px',
          height: '420px',
          background: 'rgba(12, 15, 30, 0.95)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(6, 182, 212, 0.3)',
          borderRadius: '16px',
          marginBottom: '16px',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 10px 40px rgba(0,0,0,0.5)',
          overflow: 'hidden'
        }}>
          {/* Header */}
          <div style={{
            padding: '16px',
            background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.2), rgba(6, 182, 212, 0.2))',
            borderBottom: '1px solid rgba(6, 182, 212, 0.3)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ fontSize: '20px' }}>🤖</div>
              <div style={{ fontFamily: 'var(--font-head)', fontWeight: '600', fontSize: '15px', color: '#fff' }}>
                Shraddha's AI Assistant
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} style={{
              background: 'transparent', border: 'none', color: '#8892b0', cursor: 'pointer', fontSize: '20px'
            }}>&times;</button>
          </div>

          {/* Messages */}
          <div className="chat-container" style={{
            flex: 1, padding: '16px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px'
          }}>
            {messages.map((msg, idx) => (
              <div key={idx} style={{
                alignSelf: msg.isBot ? 'flex-start' : 'flex-end',
                background: msg.isBot ? 'rgba(124, 58, 237, 0.15)' : 'rgba(6, 182, 212, 0.15)',
                border: `1px solid ${msg.isBot ? 'rgba(124, 58, 237, 0.3)' : 'rgba(6, 182, 212, 0.3)'}`,
                padding: '10px 14px',
                borderRadius: msg.isBot ? '12px 12px 12px 4px' : '12px 12px 4px 12px',
                maxWidth: '85%',
                color: '#f0f0f8',
                fontSize: '13px',
                lineHeight: '1.5'
              }}>
                {msg.text}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Preset Questions */}
          <div style={{ padding: '12px', borderTop: '1px solid rgba(124, 58, 237, 0.2)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {presetQuestions.map((q, idx) => (
              <button key={idx} onClick={() => handleQuestionClick(q)} style={{
                background: 'rgba(6, 182, 212, 0.05)',
                border: '1px solid rgba(6, 182, 212, 0.3)',
                padding: '8px 12px',
                borderRadius: '8px',
                color: '#67e8f9',
                fontSize: '12px',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'all 0.2s',
                fontFamily: 'var(--font-body)'
              }}
              onMouseOver={(e) => { e.currentTarget.style.background = 'rgba(6, 182, 212, 0.15)' }}
              onMouseOut={(e) => { e.currentTarget.style.background = 'rgba(6, 182, 212, 0.05)' }}>
                {q}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Floating Robot Button */}
      {!isOpen && (
        <button onClick={() => setIsOpen(true)} style={{
          background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
          border: 'none',
          borderRadius: '50%',
          width: '60px',
          height: '60px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '32px',
          animation: 'floatBot 3s ease-in-out infinite, botGlow 2s infinite',
          transition: 'transform 0.2s'
        }}
        onMouseOver={(e) => { e.currentTarget.style.transform = 'scale(1.1)'; }}
        onMouseOut={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}>
          🤖
        </button>
      )}
    </div>
  );
}
