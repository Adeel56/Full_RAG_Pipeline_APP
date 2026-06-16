"use client";

import { Network } from "lucide-react";

export default function GraphVisualizer() {
  return (
    <div className="w-full h-64 bg-slate-900 border border-slate-700 rounded-xl flex flex-col items-center justify-center p-6 text-center">
      <Network className="text-indigo-500 mb-4" size={48} />
      <h3 className="text-xl font-bold mb-2">Knowledge Graph</h3>
      <p className="text-slate-400 text-sm">
        Entities and relationships extracted via GraphRAG will be visualized here using Force-Directed Graphs.
      </p>
    </div>
  );
}
