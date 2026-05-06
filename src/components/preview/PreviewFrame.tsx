"use client";
import React, { useEffect, useState } from "react";
import { useCanvasStore } from "@/lib/store";
import { renderToHTML } from "@/lib/renderer";

export default function PreviewFrame({ onClose }: { onClose: () => void }) {
  const nodes = useCanvasStore(state => state.nodes);
  const [srcDoc, setSrcDoc] = useState("");

  useEffect(() => {
    const { html, css, js } = renderToHTML(nodes);
    const doc = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1">
          <style>
            body { margin: 0; padding: 0; font-family: sans-serif; background: #ffffff; color: #000000; }
            * { box-sizing: border-box; }
            ${css}
          </style>
        </head>
          ${html}
          <script>
            ${js}
          </script>
        </body>
      </html>
    `;
    setSrcDoc(doc);
  }, [nodes]);

  return (
    <div className="absolute inset-0 z-50 bg-editor-bg flex flex-col">
      <div className="h-14 border-b border-editor-border bg-editor-panel flex items-center justify-between px-6 shrink-0 shadow-sm">
        <h2 className="text-sm font-bold tracking-widest text-editor-text">PREVIEW MODE</h2>
        <button 
          onClick={onClose}
          className="text-xs font-semibold bg-editor-surface hover:bg-editor-hover text-editor-text px-4 py-2 rounded-md border border-editor-border transition-colors shadow-sm"
        >
          Close Preview
        </button>
      </div>
      <div className="flex-1 overflow-hidden bg-white/5 border-t border-white/5">
        <iframe 
          srcDoc={srcDoc} 
          className="w-full h-full border-none bg-white rounded-t-xl"
          title="Preview"
          sandbox="allow-scripts"
        />
      </div>
    </div>
  );
}
