"use client";
import React, { useState, useRef, useEffect } from "react";
import { CanvasNode } from "@/lib/schema";
import { useCanvasStore } from "@/lib/store";
import { useDraggable, useDroppable } from "@dnd-kit/core";
import { getDefinition } from "@/data/componentRegistry";

// ─── Live AI Chatbot Widget ────────────────────────────
function LiveChatbot({ props, styles }: { props: Record<string, unknown>; styles: Record<string, string> }) {
  const [messages, setMessages] = useState<{ role: string; text: string }[]>([
    { role: "bot", text: String(props.title || "How can I help you?") }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const msgsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    msgsRef.current?.scrollTo(0, msgsRef.current.scrollHeight);
  }, [messages]);

  const sendMessage = async () => {
    const text = input.trim();
    if (!text || loading) return;
    
    setMessages(prev => [...prev, { role: "user", text }]);
    setInput("");
    setLoading(true);

    try {
      const endpoint = String(props.apiEndpoint || "");
      const systemPrompt = String(props.systemPrompt || "You are a helpful AI assistant.");
      const apiKey = String(props.apiKey || "");
      
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          endpoint, 
          systemPrompt,
          messages: [{ role: "user", content: text }],
          apiKey 
        })
      });
      const data = await res.json();
      let reply = "I couldn't process that.";
      if (data?.reply) {
        reply = data.reply;
      } else if (data?.error) {
        reply = data.error;
      }
      setMessages(prev => [...prev, { role: "bot", text: reply }]);
    } catch {
      setMessages(prev => [...prev, { role: "bot", text: "⚠️ Connection failed. Make sure the dev server is running." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles} className="relative font-sans shadow-2xl">
      {/* Header */}
      <div className="w-full bg-black/40 p-4 border-b border-white/10 flex items-center gap-3 shrink-0">
        <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">🤖</div>
        <div>
          <div className="text-white font-medium text-sm">{String(props.botName || "AI Assistant")}</div>
          <div className="text-green-400 text-[10px] flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block"></span> Online
          </div>
        </div>
      </div>
      {/* Messages */}
      <div ref={msgsRef} className="flex-1 w-full p-4 flex flex-col gap-3 overflow-y-auto" style={{ minHeight: "200px", maxHeight: "350px" }}>
        {messages.map((msg, i) => (
          <div key={i} className={`p-3 rounded-lg text-sm text-white max-w-[85%] ${
            msg.role === "user" 
              ? "bg-blue-600 self-end rounded-tr-sm" 
              : "bg-white/10 self-start rounded-tl-sm"
          }`}>
            {msg.text}
          </div>
        ))}
        {loading && (
          <div className="bg-white/10 self-start p-3 rounded-lg rounded-tl-sm text-sm text-white/50 max-w-[85%] animate-pulse">
            Thinking...
          </div>
        )}
      </div>
      {/* Input */}
      <div className="w-full p-3 border-t border-white/10 bg-black/20 flex gap-2 shrink-0">
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") { e.stopPropagation(); sendMessage(); } }}
          onClick={(e) => e.stopPropagation()}
          placeholder={String(props.placeholder || "Type a message...")} 
          className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-xs text-white outline-none focus:border-blue-500/50" 
        />
        <button 
          onClick={(e) => { e.stopPropagation(); sendMessage(); }}
          disabled={loading}
          className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs hover:bg-blue-500 transition-colors disabled:opacity-50 shrink-0"
        >
          ↑
        </button>
      </div>
    </div>
  );
}

// ─── Live AI Image Generator Widget ────────────────────
function LiveImageGen({ props, styles }: { props: Record<string, unknown>; styles: Record<string, string> }) {
  const [prompt, setPrompt] = useState("");
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateImage = async () => {
    const text = prompt.trim();
    if (!text || loading) return;
    
    setLoading(true);
    setError(null);
    setImageUrl(null);

    try {
      const endpoint = String(props.apiEndpoint || "");
      const apiKey = String(props.apiKey || "");
      const res = await fetch("/api/ai/image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ endpoint, inputs: text, apiKey })
      });
      const contentType = res.headers.get("content-type") || "";
      if (contentType.includes("image")) {
        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        setImageUrl(url);
      } else {
        const data = await res.json();
        setError(data?.error || "Generation returned unexpected data.");
      }
    } catch {
      setError("⚠️ Generation failed. Make sure the dev server is running.");
    } finally {
      setLoading(false);
    }
  };

  const endpointParts = String(props.apiEndpoint || "").split("/");
  const endpointName = endpointParts.length >= 5 ? endpointParts[4] : "HuggingFace";

  return (
    <div style={styles} className="relative font-sans">
      <div className="w-16 h-16 rounded-2xl bg-purple-500/20 text-purple-400 flex items-center justify-center mb-4 text-2xl mx-auto">✨</div>
      <h3 className="text-white font-bold text-lg mb-2 text-center">{String(props.title || "AI Image Generator")}</h3>
      <p className="text-white/50 text-xs mb-6 text-center">Powered by {endpointName}</p>
      
      {/* Input Row */}
      <div className="w-full flex gap-2">
        <input 
          type="text" 
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") { e.stopPropagation(); generateImage(); } }}
          onClick={(e) => e.stopPropagation()}
          placeholder={String(props.placeholder || "Describe an image...")} 
          className="flex-1 bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-purple-500/50" 
        />
        <button 
          onClick={(e) => { e.stopPropagation(); generateImage(); }}
          disabled={loading}
          className="bg-purple-600 text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-purple-500 transition-colors disabled:opacity-50 shrink-0"
        >
          {loading ? "..." : String(props.generateButtonText || "Generate")}
        </button>
      </div>
      
      {/* Output Area */}
      <div className="w-full mt-4 min-h-[200px] border-2 border-dashed border-white/10 rounded-xl bg-black/20 flex items-center justify-center overflow-hidden">
        {loading && (
          <div className="text-purple-400 text-xs animate-pulse">Generating image...</div>
        )}
        {error && (
          <div className="text-red-400 text-xs px-4 text-center">{error}</div>
        )}
        {imageUrl && (
          <img src={imageUrl} alt="Generated" className="w-full h-full object-cover rounded-xl" />
        )}
        {!loading && !error && !imageUrl && (
          <div className="text-white/20 text-xs">Image Output Area</div>
        )}
      </div>
    </div>
  );
}

// ─── Main Canvas Node ──────────────────────────────────
export default function CanvasNodeComponent({ node }: { node: CanvasNode }) {
  const { id, type, props, styles, children } = node;
  const selectedNodeId = useCanvasStore(state => state.selectedNodeId);
  const selectNode = useCanvasStore(state => state.selectNode);

  const isSelected = selectedNodeId === id;
  const def = getDefinition(type);
  // Treat container, form, AND any node with children as a droppable container
  const isContainer = def?.isContainer || type === "container" || type === "form" || (children && children.length > 0);

  const { attributes, listeners, setNodeRef: setDraggableRef, isDragging } = useDraggable({
    id: `node-drag-${id}`,
    data: { isCanvasNode: true, node },
  });

  const { isOver, setNodeRef: setDroppableRef } = useDroppable({
    id: `node-drop-${id}`,
    data: { isContainerNode: isContainer, nodeId: id },
  });

  // Compose refs — ALL nodes are droppable so items can land on any part of the template
  const setNodeRefs = (el: HTMLElement | null) => {
    setDraggableRef(el);
    setDroppableRef(el);
  };

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    selectNode(id);
  };

  const renderElement = () => {
    const Tag = (() => {
      switch (type) {
        case "header": return `h${props.level || 2}`;
        case "text": return "p";
        case "button": return "button";
        case "image": return "img";
        case "input": return "input";
        case "form": return "form";
        case "container": return "div";
        case "divider": return "hr";
        default: return "div";
      }
    })();

    const baseStyles = { ...styles };
    const elementProps: any = { ...props, style: baseStyles };

    if (type === "header" || type === "text" || type === "button") {
      return React.createElement(Tag as string, elementProps, props.text as React.ReactNode);
    }
    if (type === "image" || type === "input" || type === "divider") {
      return React.createElement(Tag as string, elementProps);
    }

    // ─── Live AI Chatbot ─────────────────────────────
    if (type === "ai-chatbot") {
      return <LiveChatbot props={props} styles={baseStyles} />;
    }

    // ─── Live AI Image Generator ─────────────────────
    if (type === "ai-image-gen") {
      return <LiveImageGen props={props} styles={baseStyles} />;
    }
    
    // Containers (including template sections)
    const childrenNodes = children.map(child => <CanvasNodeComponent key={child.id} node={child} />);
    return React.createElement(Tag as string, elementProps, 
       childrenNodes.length > 0 ? childrenNodes : <div className="text-white/20 p-4 text-center text-xs border border-dashed border-white/10 rounded-lg">Drop items here</div>
    );
  };

  return (
    <div 
      ref={setNodeRefs}
      onClick={handleClick}
      className={`relative group ${isDragging ? "opacity-30" : "opacity-100"}`}
    >
      <div 
        {...listeners}
        {...attributes}
        className={`absolute -top-0 -left-6 w-5 h-5 bg-editor-accent text-white rounded-l cursor-grab items-center justify-center text-xs opacity-0 group-hover:opacity-100 flex z-20 transition-opacity ${isSelected ? "!opacity-100" : ""}`}
      >
        <span className="leading-none text-[12px] pt-0.5">≡</span>
      </div>

      {isSelected && (
        <div className="absolute inset-0 ring-2 ring-editor-accent pointer-events-none z-10 transition-all rounded-[inherit]"></div>
      )}
      {!isSelected && (
        <div className="absolute inset-0 ring-1 ring-editor-border opacity-0 group-hover:opacity-100 pointer-events-none z-10 transition-opacity rounded-[inherit]"></div>
      )}
      {isOver && (
        <div className="absolute inset-0 bg-editor-accent/10 ring-2 ring-editor-accent pointer-events-none z-10 rounded-[inherit]"></div>
      )}

      {renderElement()}
    </div>
  );
}
