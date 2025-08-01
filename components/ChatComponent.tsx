"use client";
import { useState } from 'react';
import axios from 'axios';

export default function ChatComponent() {
  const [message, setMessage] = useState('');
  const [response, setResponse] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const binoBotUrl = process.env.NEXT_PUBLIC_BINO_BOT_URL || 'https://bino.bot/api/messages';
    const apiKey = process.env.NEXT_PUBLIC_BINO_BOT_API_KEY || 'your-api-key';
    try {
      const res = await axios.post(binoBotUrl, { message }, {
        headers: { Authorization: `Bearer ${apiKey}` },
      });
      setResponse(res.data.reply || 'No response');
    } catch (err) {
      setResponse('Error connecting to bino.bot');
    }
  };

  return (
    <div className="p-4">
      <form onSubmit={handleSubmit} className="flex flex-col gap-2">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ask bino.bot..."
          className="border p-2 rounded"
        />
        <button type="submit" className="bg-blue-500 text-white p-2 rounded">
          Send
        </button>
      </form>
      {response && <p className="mt-2">{response}</p>}
    </div>
  );
}