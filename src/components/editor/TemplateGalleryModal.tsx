import React from 'react';
import { useCanvasStore } from '@/lib/store';
import { templateRegistry, TemplateDefinition } from '@/data/templateRegistry';
import { X, LayoutTemplate } from 'lucide-react';

interface TemplateGalleryModalProps {
  onClose: () => void;
}

export default function TemplateGalleryModal({ onClose }: TemplateGalleryModalProps) {
  const setNodes = useCanvasStore((state: any) => state.setNodes);

  const handleSelect = (template: TemplateDefinition) => {
    if (true) {
      setNodes(template.nodesFactory());
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-8 backdrop-blur-sm">
      <div className="bg-editor-bg border border-editor-border rounded-xl shadow-2xl w-full max-w-6xl h-full max-h-[85vh] flex flex-col overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-editor-border">
          <div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
              <LayoutTemplate className="text-editor-accent" />
              Start with a Template
            </h2>
            <p className="text-editor-text-muted mt-1">Choose a pre-built layout to kickstart your project</p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-editor-surface rounded-full transition-colors text-editor-text-muted hover:text-white"
          >
            <X size={24} />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {templateRegistry.map(template => (
              <div 
                key={template.id}
                onClick={() => handleSelect(template)}
                className="group cursor-pointer bg-editor-surface border border-editor-border rounded-xl overflow-hidden hover:border-editor-accent transition-all duration-300 hover:shadow-glow flex flex-col"
              >
                <div className="h-56 w-full bg-[#0d0d14] overflow-hidden relative border-b border-editor-border">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img 
                    src={template.image} 
                    alt={template.label}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                    <span className="text-white text-sm font-bold tracking-widest uppercase text-editor-accent shadow-sm">Get Started</span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-bold text-white group-hover:text-editor-accent transition-colors">{template.label}</h3>
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-[#161622] text-editor-text px-2 py-1 rounded border border-editor-border">
                      {template.category}
                    </span>
                  </div>
                  <p className="text-sm text-editor-text-muted line-clamp-2 leading-relaxed">
                    {template.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
