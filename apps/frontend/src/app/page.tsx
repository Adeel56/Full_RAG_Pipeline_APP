"use client";

import { useQuery, gql } from "@apollo/client";
import { Search, Library, Network, FileText, Send, Sparkles, Settings } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

const GET_HELLO = gql`
  query GetHello {
    hello
  }
`;

export default function Home() {
  const { data, loading } = useQuery(GET_HELLO);

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-200">
      <header className="px-6 py-4 border-b border-slate-800 bg-slate-900/50 flex justify-between items-center backdrop-blur-md">
        <div className="flex items-center gap-2">
          <Sparkles className="text-blue-500" />
          <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-500">
            Ultimate RAG
          </h1>
        </div>
        <div className="flex gap-4">
          <Link href="/settings" className="px-4 py-2 bg-slate-800 rounded-lg hover:bg-slate-700 transition flex items-center gap-2">
            <Settings size={18} />
            Settings
          </Link>
          <button className="px-4 py-2 bg-slate-800 rounded-lg hover:bg-slate-700 transition flex items-center gap-2">
            <Library size={18} />
            Workspaces
          </button>
          <button className="px-4 py-2 bg-indigo-600 rounded-lg hover:bg-indigo-500 transition text-white">
            Upload Docs
          </button>
        </div>
      </header>

      <main className="flex-grow flex flex-col items-center justify-center p-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-2xl mb-12"
        >
          <h2 className="text-4xl font-extrabold mb-4">What do you want to know?</h2>
          <p className="text-slate-400">
            Query across your namespaces using Triple-Fusion Search & GraphRAG. 
            <span className="block mt-2 text-indigo-400">
              API Status: {loading ? "Connecting..." : data?.hello}
            </span>
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="w-full max-w-3xl relative"
        >
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            <Search className="text-slate-400" />
          </div>
          <input 
            type="text" 
            placeholder="Ask anything or search your knowledge graph..." 
            className="w-full bg-slate-900 border border-slate-700 rounded-2xl py-4 pl-12 pr-16 text-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all shadow-xl"
          />
          <div className="absolute inset-y-0 right-2 flex items-center">
            <button className="p-2 bg-indigo-600 rounded-xl hover:bg-indigo-500 transition shadow-md">
              <Send size={20} className="text-white" />
            </button>
          </div>
        </motion.div>

        <div className="flex gap-4 mt-8">
          <Badge icon={<FileText size={16} />} text="Dense Vector" />
          <Badge icon={<Network size={16} />} text="Knowledge Graph" />
          <Badge icon={<Library size={16} />} text="Memory Active" />
        </div>
      </main>
    </div>
  );
}

function Badge({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-800/50 border border-slate-700 rounded-full text-sm text-slate-300">
      {icon}
      {text}
    </div>
  );
}
