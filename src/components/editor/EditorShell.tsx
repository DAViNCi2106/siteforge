"use client";

import React, { useState, useEffect } from "react";
import LeftSidebar from "./LeftSidebar";
import Canvas from "./Canvas";
import RightSidebar from "./RightSidebar";
import Toolbar from "./Toolbar";
import useDragAndDrop from "@/hooks/useDragAndDrop";
import PreviewFrame from "@/components/preview/PreviewFrame";
import TemplateGalleryModal from "./TemplateGalleryModal";
import { DndContext, pointerWithin } from "@dnd-kit/core";
import { useCanvasStore } from "@/lib/store";

export default function EditorShell() {
  const { handleDragEnd } = useDragAndDrop();
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isTemplateGalleryOpen, setIsTemplateGalleryOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const nodes = useCanvasStore((state: any) => state.nodes);

  useEffect(() => {
    setIsMounted(true);
    if (nodes.length === 0) {
      setIsTemplateGalleryOpen(true);
    }
  }, [nodes.length]);

  if (!isMounted) {
    return null; // Prevent hydration mismatch until client takes over fully
  }

  return (
    <DndContext onDragEnd={handleDragEnd} collisionDetection={pointerWithin}>
      <div className="flex flex-col h-full bg-editor-bg text-editor-text relative">
        <Toolbar 
          onPreview={() => setIsPreviewOpen(true)} 
          onShowTemplates={() => setIsTemplateGalleryOpen(true)}
        />
        <div className="flex flex-1 overflow-hidden">
          <LeftSidebar />
          <Canvas />
          <RightSidebar />
        </div>
        {isPreviewOpen && <PreviewFrame onClose={() => setIsPreviewOpen(false)} />}
        {isTemplateGalleryOpen && <TemplateGalleryModal onClose={() => setIsTemplateGalleryOpen(false)} />}
      </div>
    </DndContext>
  );
}
