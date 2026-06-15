"use client";

import { useState } from "react";
import { useMutation, gql } from "@apollo/client";
import { Send, User, Bot, Sparkles, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

const SEND_CHAT = gql`
  mutation SendChat($query: String!) {
    sendChat(query: $query)
  }
`;

export default function ChatPage() {
  const [messages, setMessages] = useState([{ role: "bot", content: "Hello! How can I help you search your knowledge base today?" }]);
  const [input, setInput] = useState("");
  const [sendChat, { loading }] = useMutation(SEND_CHAT);

  const handleSend = async () => {
    if (!input.trim()) return;
    const query = input;
    setMessages((prev) => [...prev, { role: "user", content: query }]);
    setInput("");

    try {
      const { data } = await sendChat({ variables: { query } });
      setMessages((prev) => [...prev, { role: "bot", content: data.sendChat }]);
    } catch (err) {
      setMessages((prev) => [...prev, { role: "bot", content: "Error connecting to backend." }]);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-slate-950 text-slate-200">
      <header className="px-6 py-4 border-b border-slate-800 bg-slate-900 flex items-center gap-2">
        <Sparkles className="text-blue-500" />
        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-500">
          Chat Interface
        </h1>
      </header>

      <main className="flex-grow overflow-y-auto p-6 space-y-4 max-w-4xl mx-auto w-full">
        {messages.map((msg, idx) => (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            key={idx} 
            className={`flex gap-4 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            {msg.role === "bot" && (
              <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center flex-shrink-0">
                <Bot size={18} className="text-white" />
              </div>
            )}
            <div className={`p-4 rounded-2xl max-w-[80%] ${msg.role === "user" ? "bg-slate-800 text-white" : "bg-slate-900 border border-slate-700 text-slate-300"}`}>
              {msg.content}
            </div>
            {msg.role === "user" && (
              <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center flex-shrink-0">
                <User size={18} className="text-white" />
              </div>
            )}
          </motion.div>
        ))}
        {loading && (
          <div className="flex gap-4 justify-start">
            <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center flex-shrink-0">
              <Loader2 size={18} className="text-white animate-spin" />
            </div>
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-700 text-slate-400 flex items-center gap-2">
              Thinking via Triple-Fusion...
            </div>
          </div>
        )}
      </main>

      <footer className="p-4 border-t border-slate-800 bg-slate-900/50">
        <div className="max-w-4xl mx-auto relative">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Ask a question..." 
            className="w-full bg-slate-900 border border-slate-700 rounded-xl py-4 pl-4 pr-16 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button 
            onClick={handleSend}
            disabled={loading || !input.trim()}
            className="absolute inset-y-2 right-2 p-2 bg-indigo-600 rounded-lg hover:bg-indigo-500 transition disabled:opacity-50"
          >
            <Send size={20} className="text-white" />
          </button>
        </div>
      </footer>
    </div>
  );
}
