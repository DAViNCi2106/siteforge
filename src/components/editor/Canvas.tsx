"use client";
import { useCanvasStore, CanvasStore } from "@/lib/store";
import { useDroppable } from "@dnd-kit/core";
import CanvasNodeComponent from "./CanvasNode";

export default function Canvas() {
  const nodes = useCanvasStore((state: CanvasStore) => state.nodes);
  const selectNode = useCanvasStore((state: CanvasStore) => state.selectNode);

  const { isOver, setNodeRef } = useDroppable({
    id: "canvas-root",
    data: { isCanvasRoot: true },
  });

  return (
    <div 
      className="flex-1 bg-editor-bg p-8 overflow-y-auto min-h-full"
      onClick={() => selectNode(null)}
    >
      <div 
        ref={setNodeRef}
        className={`max-w-5xl mx-auto h-full min-h-[800px] border-2 border-editor-border rounded-xl flex flex-col transition-all bg-editor-surface relative shadow-sm ${
          nodes.length === 0 ? "border-dashed items-center justify-center" : "items-start justify-start border-solid p-6"
        } ${isOver ? "bg-editor-hover/50 border-editor-accent ring-4 ring-editor-accent/20" : ""}`}
      >
        {nodes.length === 0 ? (
          <div className="flex flex-col items-center gap-4 pointer-events-none">
            <div className="w-16 h-16 rounded-full bg-editor-panel flex items-center justify-center shadow-glow">
              <svg className="w-8 h-8 text-editor-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </div>
            <p className="text-lg text-editor-text">Drag and drop components here</p>
            <p className="text-sm text-editor-text-muted max-w-sm text-center">
              Build your website by dragging components from the left sidebar onto the canvas.
            </p>
          </div>
        ) : (
          <div className="w-full h-full flex flex-col gap-[3px]">
            {nodes.map(node => (
              <CanvasNodeComponent key={node.id} node={node} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
