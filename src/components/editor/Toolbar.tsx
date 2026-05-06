import React, { useState } from "react";
import { Play, Download, Rocket, Loader2, LayoutTemplate } from "lucide-react";
import { exportToZip } from "@/lib/exporter";
import { deployToNetlify } from "@/lib/deployer";
import { useCanvasStore } from "@/lib/store";

export default function Toolbar({ onPreview, onShowTemplates }: { onPreview?: () => void, onShowTemplates?: () => void }) {
  const nodes = useCanvasStore((state: any) => state.nodes);
  const [isDeploying, setIsDeploying] = useState(false);

  const handleExport = async () => {
    await exportToZip(nodes);
  };

  const handleDeploy = async () => {
    const token = window.prompt("Enter your Netlify Personal Access Token to deploy:");
    if (!token) return;
    
    setIsDeploying(true);
    try {
      const url = await deployToNetlify(nodes, token);
      alert(`Success! Site deployed to: ${url}`);
      window.open(url, '_blank');
    } catch (err: any) {
      alert(err.message);
    } finally {
      setIsDeploying(false);
    }
  };

  return (
    <div className="h-14 border-b border-editor-border bg-editor-panel flex items-center justify-between px-6 z-10 shadow-sm shrink-0">
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 rounded bg-editor-accent flex items-center justify-center">
          <span className="text-white font-bold text-xs" style={{ fontFamily: "serif"}}>R</span>
        </div>
        <div className="font-bold text-sm tracking-widest text-editor-text">RIN BUILDER</div>
      </div>
      <div className="flex items-center gap-3">
        <button 
          onClick={onShowTemplates}
          className="flex items-center gap-2 text-xs font-semibold bg-editor-surface hover:bg-editor-hover text-editor-text px-4 py-2 rounded-md transition-colors border border-editor-border"
        >
          <LayoutTemplate size={14} className="text-editor-accent" />
          Templates
        </button>
        <div className="w-[1px] h-6 bg-editor-border mx-2"></div>
        <button 
          onClick={onPreview}
          className="flex items-center gap-2 text-xs font-semibold bg-editor-surface hover:bg-editor-hover text-editor-text px-4 py-2 rounded-md transition-colors border border-editor-border"
        >
          <Play size={14} />
          Preview
        </button>
        <button 
          onClick={handleExport}
          className="flex items-center gap-2 text-xs font-semibold bg-editor-surface hover:bg-editor-hover text-editor-text px-4 py-2 rounded-md transition-colors border border-editor-border"
        >
          <Download size={14} />
          Export ZIP
        </button>
        <button 
          onClick={handleDeploy}
          disabled={isDeploying}
          className="flex items-center gap-2 text-xs font-bold bg-editor-accent hover:bg-editor-accent-hover text-white px-5 py-2 rounded-md transition-colors shadow-glow hover:shadow-glow-lg disabled:opacity-50"
        >
          {isDeploying ? <Loader2 size={14} className="animate-spin" /> : <Rocket size={14} />}
          {isDeploying ? 'Deploying...' : 'Deploy'}
        </button>
      </div>
    </div>
  );
}
