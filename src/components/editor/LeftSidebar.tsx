"use client";
import React, { useState } from "react";
import { componentRegistry } from "@/data/componentRegistry";
import { blockRegistry } from "@/data/blockRegistry";
import { templateRegistry, TemplateDefinition } from "@/data/templateRegistry";
import { agentRegistry } from "@/data/agentRegistry";
import { useDraggable } from "@dnd-kit/core";
import { useCanvasStore } from "@/lib/store";

function DraggableSidebarItem({ comp, isBlock = false, isAgent = false }: { comp: any; isBlock?: boolean; isAgent?: boolean }) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `sidebar-${isAgent ? 'agent' : isBlock ? 'block' : 'elem'}-${isAgent || isBlock ? comp.id : comp.type}`,
    data: {
      isSidebarItem: true,
      isBlockItem: isBlock,
      isAgentItem: isAgent,
      componentType: isAgent || isBlock ? comp.id : comp.type,
    },
  });

  const Icon = comp.icon;
  return (
    <div 
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className={`flex flex-col items-center justify-center p-3 rounded-lg bg-editor-surface border border-editor-border hover:bg-editor-hover hover:border-editor-accent cursor-grab text-xs text-editor-text gap-2 transition-all duration-200 ${isDragging ? "opacity-50" : ""}`}
    >
      <Icon size={20} className="text-editor-accent" />
      <span className="font-medium text-editor-text-muted text-center leading-tight">{comp.label}</span>
    </div>
  );
}

export default function LeftSidebar() {
  const [activeTab, setActiveTab] = useState<"elements" | "blocks" | "templates" | "agents">("elements");
  const [selectedTemplateId, setSelectedTemplateId] = useState<string | null>(null);
  const setNodes = useCanvasStore((state: any) => state.setNodes);

  const applyTemplate = (template: TemplateDefinition) => {
    setNodes(template.nodesFactory());
  };

  return (
    <div className="w-[280px] border-r border-editor-border bg-editor-panel flex flex-col h-full overflow-hidden shrink-0 shadow-sm z-10">
      <div className="p-3 border-b border-editor-border grid grid-cols-4 gap-1 bg-editor-surface shrink-0 pt-4">
        <button 
          onClick={() => setActiveTab("elements")}
          className={`text-[10px] font-bold uppercase tracking-wider py-2 px-1 rounded transition-colors ${activeTab === 'elements' ? "bg-editor-accent text-white shadow-sm" : "text-editor-text-muted hover:bg-editor-hover"}`}
        >
          Elements
        </button>
        <button 
          onClick={() => setActiveTab("blocks")}
          className={`text-[10px] font-bold uppercase tracking-wider py-2 px-1 rounded transition-colors ${activeTab === 'blocks' ? "bg-editor-accent text-white shadow-sm" : "text-editor-text-muted hover:bg-editor-hover"}`}
        >
          Blocks
        </button>
        <button 
          onClick={() => setActiveTab("agents")}
          className={`text-[10px] font-bold uppercase tracking-wider py-2 px-1 rounded transition-colors ${activeTab === 'agents' ? "bg-editor-accent text-white shadow-sm" : "text-editor-text-muted hover:bg-editor-hover"}`}
        >
          Agents
        </button>
        <button 
          onClick={() => setActiveTab("templates")}
          className={`text-[10px] font-bold uppercase tracking-wider py-2 px-1 rounded transition-colors ${activeTab === 'templates' ? "bg-editor-accent text-white shadow-sm" : "text-editor-text-muted hover:bg-editor-hover"}`}
        >
          Templates
        </button>
      </div>

      <div className="p-4 overflow-y-auto flex-1">
        {activeTab === "elements" && (
          <div className="grid grid-cols-2 gap-3">
            {componentRegistry.map((comp) => (
              <DraggableSidebarItem key={comp.type} comp={comp} isBlock={false} />
            ))}
          </div>
        )}
        {activeTab === "blocks" && (
          <div className="grid grid-cols-2 gap-3">
            {blockRegistry.map((block) => (
              <DraggableSidebarItem key={block.id} comp={block} isBlock={true} />
            ))}
          </div>
        )}
        {activeTab === "agents" && (
          <div className="grid grid-cols-2 gap-3">
            {agentRegistry.map((agent) => (
              <DraggableSidebarItem key={agent.id} comp={agent} isAgent={true} />
            ))}
          </div>
        )}
        {activeTab === "templates" && (
          <div className="grid grid-cols-1 gap-3">
            {templateRegistry.map((tpl) => {
              const isSelected = selectedTemplateId === tpl.id;
              return (
                <div 
                  key={tpl.id}
                  onClick={() => setSelectedTemplateId(isSelected ? null : tpl.id)}
                  className={`flex flex-col p-4 rounded-lg border cursor-pointer gap-2 transition-all duration-200 group ${isSelected ? 'bg-editor-hover border-editor-accent shadow-glow' : 'bg-editor-surface border-editor-border hover:bg-editor-hover hover:border-editor-accent/50'}`}
                >
                  <span className={`font-semibold text-sm ${isSelected ? 'text-editor-accent' : 'text-editor-text group-hover:text-white'}`}>{tpl.label}</span>
                  <span className="text-xs text-editor-text-muted leading-relaxed">{tpl.description}</span>
                  
                  {isSelected && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        applyTemplate(tpl);
                      }}
                      className="mt-2 w-full bg-editor-accent text-white py-2 px-4 rounded-md font-bold text-xs uppercase tracking-wider hover:bg-opacity-80 transition-colors shadow-sm"
                    >
                      Get Started
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
