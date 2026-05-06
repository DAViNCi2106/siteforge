"use client";
import { DragEndEvent } from "@dnd-kit/core";
import { getDefinition } from "@/data/componentRegistry";
import { blockRegistry } from "@/data/blockRegistry";
import { agentRegistry } from "@/data/agentRegistry";
import { useCanvasStore, generateId, cloneWithNewIds } from "@/lib/store";
import { CanvasNode } from "@/lib/schema";

/**
 * Walk the node tree to find the parent of a given nodeId.
 * Returns the parent node's id, or null if the node is at root level.
 */
function findParentId(nodes: CanvasNode[], targetId: string, currentParentId: string | null = null): string | null | undefined {
  for (const n of nodes) {
    if (n.id === targetId) return currentParentId;
    const found = findParentId(n.children || [], targetId, n.id);
    if (found !== undefined) return found;
  }
  return undefined; // not found in this branch
}

export default function useDragAndDrop() {
  const addNode = useCanvasStore(state => state.addNode);
  const moveNode = useCanvasStore(state => state.moveNode);
  const nodes = useCanvasStore(state => state.nodes);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeData = active.data.current;
    const overData = over.data.current;

    if (!activeData || !overData) return;

    const overIsCanvasRoot = overData.isCanvasRoot;
    
    // Determine the drop target:
    // - If dropping on canvas root → parentId = null (add at root)
    // - If dropping on a container node → parentId = that node's id
    // - If dropping on a non-container node (text, header, button inside a template)
    //   → find that node's parent container and drop there instead
    let parentId: string | null;
    
    if (overIsCanvasRoot) {
      parentId = null;
    } else if (overData.isContainerNode) {
      parentId = overData.nodeId;
    } else {
      // Non-container node: route to its parent container, or root if at top level
      const foundParent = findParentId(nodes, overData.nodeId);
      parentId = foundParent !== undefined ? foundParent : null;
    }

    if (activeData.isSidebarItem) {
      // Create new node
      const componentType = activeData.componentType;
      let newNode;
      
      if (activeData.isBlockItem) {
        const def = blockRegistry.find(b => b.id === componentType);
        if (!def) return;
        newNode = cloneWithNewIds(def.nodesFactory());
      } else if (activeData.isAgentItem) {
        const def = agentRegistry.find(a => a.id === componentType);
        if (!def) return;
        newNode = def.createNode();
      } else {
        const def = getDefinition(componentType);
        if (!def) return;
        newNode = def.createNode(generateId());
      }
      
      addNode(newNode, parentId);
    } else if (activeData.isCanvasNode) {
      // Reorder or Move existing node
      const activeNodeId = activeData.node.id;
      if (activeNodeId === parentId) return;
      moveNode(activeNodeId, parentId, -1);
    }
  };

  return { handleDragEnd };
}
