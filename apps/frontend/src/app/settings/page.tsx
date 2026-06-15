"use client";

import { useState } from "react";
import { Settings, Save, CheckCircle2, Server, Cloud } from "lucide-react";
import { motion } from "framer-motion";
import { useMutation, gql } from "@apollo/client";

const UPDATE_SETTINGS = gql`
  mutation UpdateSettings($llmProvider: String!, $modelName: String!, $apiKey: String!) {
    updateSettings(llmProvider: $llmProvider, modelName: $modelName, apiKey: $apiKey)
  }
`;

export default function SettingsPage() {
  const [provider, setProvider] = useState("openrouter");
  const [modelName, setModelName] = useState("google/gemini-2.5-flash");
  const [apiKey, setApiKey] = useState("");
  const [saved, setSaved] = useState(false);
  
  const [updateSettings, { loading }] = useMutation(UPDATE_SETTINGS);

  const handleSave = async () => {
    try {
      await updateSettings({
        variables: { llmProvider: provider, modelName, apiKey }
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      console.error("Failed to save settings", err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-8 flex flex-col items-center">
      <header className="w-full max-w-2xl flex items-center gap-3 mb-10">
        <Settings className="text-indigo-500" size={32} />
        <h1 className="text-3xl font-bold">AI Configuration</h1>
      </header>

      <div className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl">
        <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
          Select AI Engine
        </h2>
        
        <div className="grid grid-cols-2 gap-4 mb-8">
          <button 
            onClick={() => setProvider("openrouter")}
            className={`p-6 rounded-2xl border-2 transition ${provider === "openrouter" ? "border-indigo-500 bg-indigo-500/10" : "border-slate-700 hover:border-slate-500 bg-slate-800"}`}
          >
            <Cloud className={`mb-3 ${provider === "openrouter" ? "text-indigo-400" : "text-slate-400"}`} size={32} />
            <h3 className="text-lg font-bold">Online (OpenRouter)</h3>
            <p className="text-sm text-slate-400 mt-2">Use cloud models via API</p>
          </button>
          
          <button 
            onClick={() => setProvider("ollama")}
            className={`p-6 rounded-2xl border-2 transition ${provider === "ollama" ? "border-indigo-500 bg-indigo-500/10" : "border-slate-700 hover:border-slate-500 bg-slate-800"}`}
          >
            <Server className={`mb-3 ${provider === "ollama" ? "text-indigo-400" : "text-slate-400"}`} size={32} />
            <h3 className="text-lg font-bold">Offline (Ollama)</h3>
            <p className="text-sm text-slate-400 mt-2">Run local models securely</p>
          </button>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2">Model Name</label>
            <input 
              type="text" 
              value={modelName}
              onChange={(e) => setModelName(e.target.value)}
              placeholder={provider === "openrouter" ? "google/gemini-2.5-flash" : "llama3"}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:border-indigo-500 transition"
            />
          </div>

          <motion.div 
            initial={false}
            animate={{ height: provider === "openrouter" ? "auto" : 0, opacity: provider === "openrouter" ? 1 : 0 }}
            className="overflow-hidden"
          >
            <label className="block text-sm font-medium text-slate-400 mb-2">API Key</label>
            <input 
              type="password" 
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="sk-or-v1-..."
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:border-indigo-500 transition"
            />
            <p className="text-xs text-slate-500 mt-2">Keys are securely encrypted in the database before storage.</p>
          </motion.div>
        </div>

        <div className="mt-10 flex justify-end">
          <button 
            onClick={handleSave}
            disabled={loading}
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 rounded-xl font-medium transition flex items-center gap-2 disabled:opacity-50"
          >
            {saved ? <CheckCircle2 size={20} /> : <Save size={20} />}
            {saved ? "Saved Securely!" : "Save Configuration"}
          </button>
        </div>
      </div>
    </div>
  );
}
