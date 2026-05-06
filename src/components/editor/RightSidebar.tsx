"use client";
import React from "react";
import { useCanvasStore, CanvasStore } from "@/lib/store";

export default function RightSidebar() {
  const selectedNodeId = useCanvasStore((state: CanvasStore) => state.selectedNodeId);
  const nodes = useCanvasStore((state: CanvasStore) => state.nodes);
  const updateNode = useCanvasStore((state: CanvasStore) => state.updateNode);
  const removeNode = useCanvasStore((state: CanvasStore) => state.removeNode);
  const getNodeById = useCanvasStore((state: CanvasStore) => state.getNodeById);

  const selectedNode = selectedNodeId ? getNodeById(selectedNodeId) : null;

  if (!selectedNode) {
    return (
      <div className="w-[300px] border-l border-editor-border bg-editor-panel flex flex-col h-full shrink-0">
        <div className="p-4 border-b border-editor-border">
          <h2 className="text-xs font-semibold text-editor-text-muted uppercase tracking-wider">Properties</h2>
        </div>
        <div className="p-4 flex-1 flex flex-col items-center justify-center text-editor-text-muted text-sm gap-3">
          <svg className="w-10 h-10 text-editor-border" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
          </svg>
          <span className="text-center px-4">Select a component on the canvas to edit its properties and styles</span>
        </div>
      </div>
    );
  }

  const handlePropChange = (key: string, value: string) => {
    updateNode(selectedNode.id, { props: { [key]: value } });
  };

  const handleStyleChange = (key: string, value: string) => {
    updateNode(selectedNode.id, { styles: { [key]: value } });
  };

  return (
    <div className="w-[300px] border-l border-editor-border bg-editor-panel flex flex-col h-full shrink-0 overflow-y-auto">
      <div className="p-4 border-b border-editor-border flex items-center justify-between">
        <h2 className="text-xs font-semibold text-editor-text uppercase tracking-wider">
          {selectedNode.type} Settings
        </h2>
        <button 
          onClick={() => removeNode(selectedNode.id)}
          className="text-editor-danger hover:bg-editor-danger/10 p-1.5 rounded transition-colors"
          title="Delete component"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
        </button>
      </div>

      <div className="p-4 space-y-6">
        {Object.keys(selectedNode.props).length > 0 && (
          <div className="space-y-3">
            <h3 className="text-xs font-semibold text-editor-text-muted uppercase tracking-wider">Properties</h3>
            {Object.entries(selectedNode.props).map(([key, val]) => (
              <div key={key} className="flex flex-col gap-1.5">
                <label className="text-[11px] text-editor-text-muted capitalize">{key}</label>
                {(key === "systemPrompt" || key === "description") ? (
                  <textarea 
                    value={String(val)} 
                    onChange={(e) => handlePropChange(key, e.target.value)}
                    className="bg-editor-surface border border-editor-border rounded px-2.5 py-1.5 text-xs text-editor-text focus:outline-none focus:border-editor-accent min-h-[80px]"
                  />
                ) : (
                  <input 
                    type="text" 
                    value={String(val)} 
                    onChange={(e) => handlePropChange(key, e.target.value)}
                    className="bg-editor-surface border border-editor-border rounded px-2.5 py-1.5 text-xs text-editor-text focus:outline-none focus:border-editor-accent"
                  />
                )}
              </div>
            ))}
          </div>
        )}

        {Object.keys(selectedNode.styles).length > 0 && (
          <div className="space-y-3">
            <h3 className="text-xs font-semibold text-editor-text-muted uppercase tracking-wider">Styles</h3>
            {Object.entries(selectedNode.styles).map(([key, val]) => (
              <div key={key} className="flex flex-col gap-1.5">
                <label className="text-[11px] text-editor-text-muted font-mono">{key}</label>
                <input 
                  type="text" 
                  value={val} 
                  onChange={(e) => handleStyleChange(key, e.target.value)}
                  className="bg-editor-surface border border-editor-border rounded px-2.5 py-1.5 text-xs text-editor-text focus:outline-none focus:border-editor-accent font-mono"
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
