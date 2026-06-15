"use client";

import { Library, Folder, Upload, Plus } from "lucide-react";

export default function WorkspacesPage() {
  const workspaces = [
    { id: 1, name: "Legal Documents", docs: 12 },
    { id: 2, name: "Engineering Specs", docs: 45 },
    { id: 3, name: "Finance Q3", docs: 8 },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-8">
      <header className="flex justify-between items-center mb-12">
        <div className="flex items-center gap-3">
          <Library className="text-indigo-500" size={32} />
          <h1 className="text-3xl font-bold">Workspaces</h1>
        </div>
        <button className="px-4 py-2 bg-indigo-600 rounded-lg hover:bg-indigo-500 transition flex items-center gap-2">
          <Plus size={18} /> New Workspace
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {workspaces.map((ws) => (
          <div key={ws.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-indigo-500 transition cursor-pointer group">
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center group-hover:bg-indigo-500/20 transition">
                <Folder className="text-indigo-400" />
              </div>
            </div>
            <h3 className="text-xl font-semibold mb-2">{ws.name}</h3>
            <p className="text-slate-400">{ws.docs} Documents Indexed</p>
          </div>
        ))}

        <div className="bg-slate-900/50 border border-dashed border-slate-700 rounded-2xl p-6 flex flex-col items-center justify-center hover:bg-slate-900 transition cursor-pointer min-h-[200px]">
          <Upload className="text-slate-500 mb-4" size={32} />
          <p className="text-slate-400 font-medium">Upload new documents</p>
        </div>
      </div>
    </div>
  );
}
