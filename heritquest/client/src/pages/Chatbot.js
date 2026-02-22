import React, { useState } from 'react';
import { chat } from '../services/api';

export default function Chatbot() {
  const [q, setQ] = useState('');
  const [messages, setMessages] = useState([]);

  const send = async () => {
    if (!q) return;
    const userMsg = { sender: 'user', text: q };
    setMessages(m => [...m, userMsg]);
    const res = await chat({ query: q, userId: null });
    setMessages(m => [...m, { sender: 'bot', text: res.data.text }]);
    setQ('');
  };

  return (
    <div>
      <h2 className="text-2xl mb-4">Cultural Guide Chat</h2>
      <div className="border rounded p-4 h-96 overflow-auto bg-white">
        {messages.map((m, i) => (
          <div key={i} className={`mb-2 ${m.sender === 'bot' ? 'text-gray-800' : 'text-right'}`}>
            <div className={`inline-block p-2 rounded ${m.sender === 'bot' ? 'bg-gray-100' : 'bg-amber-100'}`}>{m.text}</div>
          </div>
        ))}
      </div>
      <div className="mt-3 flex">
        <input value={q} onChange={e => setQ(e.target.value)} className="flex-1 p-2 border rounded" placeholder="Ask about a place, festival, ritual..." />
        <button onClick={send} className="ml-2 px-4 bg-amber-500 text-white rounded">Send</button>
      </div>
    </div>
  );
}
