import { create } from "zustand";
import type { CanvasNode, CanvasState } from "./schema";

// ─── Helpers ───────────────────────────────────────────

let _counter = 0;
export function generateId(): string {
  _counter++;
  return `node-${Date.now()}-${_counter}-${Math.random().toString(36).slice(2, 8)}`;
}

/** Deep-clone a node tree, assigning fresh IDs */
export function cloneWithNewIds(node: CanvasNode): CanvasNode {
  return {
    ...node,
    id: generateId(),
    children: node.children ? node.children.map(cloneWithNewIds) : [],
  };
}

// ─── Recursive tree helpers ────────────────────────────

function findNodeById(
  nodes: CanvasNode[],
  id: string,
): CanvasNode | undefined {
  for (const n of nodes) {
    if (n.id === id) return n;
    const found = findNodeById(n.children, id);
    if (found) return found;
  }
  return undefined;
}

function removeNodeById(nodes: CanvasNode[], id: string): CanvasNode[] {
  return nodes
    .filter((n) => n.id !== id)
    .map((n) => ({ ...n, children: removeNodeById(n.children, id) }));
}

function updateNodeById(
  nodes: CanvasNode[],
  id: string,
  updater: (n: CanvasNode) => CanvasNode,
): CanvasNode[] {
  return nodes.map((n) => {
    if (n.id === id) return updater(n);
    return { ...n, children: updateNodeById(n.children, id, updater) };
  });
}

function insertNodeAtIndex(
  nodes: CanvasNode[],
  parentId: string | null,
  node: CanvasNode,
  index: number,
  root: CanvasNode[],
): CanvasNode[] {
  if (parentId === null) {
    const copy = [...root];
    copy.splice(index, 0, node);
    return copy;
  }
  return root.map((n) => {
    if (n.id === parentId) {
      const children = [...n.children];
      children.splice(index, 0, node);
      return { ...n, children };
    }
    return {
      ...n,
      children: insertNodeAtIndex(nodes, parentId, node, index, n.children),
    };
  });
}

// ─── Store ─────────────────────────────────────────────

interface CanvasActions {
  /** Add a new node to a parent (null = root) at a given index */
  addNode: (node: CanvasNode, parentId?: string | null, index?: number) => void;
  /** Remove a node by id from anywhere in the tree */
  removeNode: (id: string) => void;
  /** Update a node's props / styles */
  updateNode: (id: string, patch: Partial<Pick<CanvasNode, "props" | "styles">>) => void;
  /** Move a node from its current position to a new parent / index */
  moveNode: (id: string, newParentId: string | null, newIndex: number) => void;
  /** Select a node (or deselect with null) */
  selectNode: (id: string | null) => void;
  /** Replace the entire tree (for undo/redo or import) */
  setNodes: (nodes: CanvasNode[]) => void;
  /** Get a node by id */
  getNodeById: (id: string) => CanvasNode | undefined;
}

export type CanvasStore = CanvasState & CanvasActions;

export const useCanvasStore = create<CanvasStore>((set, get) => ({
  nodes: [],
  selectedNodeId: null,

  addNode: (node, parentId = null, index = -1) => {
    set((state) => {
      if (parentId === null) {
        const nodes = [...state.nodes];
        if (index < 0 || index >= nodes.length) {
          nodes.push(node);
        } else {
          nodes.splice(index, 0, node);
        }
        return { nodes };
      }
      return {
        nodes: updateNodeById(state.nodes, parentId, (parent) => {
          const children = [...parent.children];
          if (index < 0 || index >= children.length) {
            children.push(node);
          } else {
            children.splice(index, 0, node);
          }
          return { ...parent, children };
        }),
      };
    });
  },

  removeNode: (id) => {
    set((state) => ({
      nodes: removeNodeById(state.nodes, id),
      selectedNodeId: state.selectedNodeId === id ? null : state.selectedNodeId,
    }));
  },

  updateNode: (id, patch) => {
    set((state) => ({
      nodes: updateNodeById(state.nodes, id, (n) => ({
        ...n,
        props: patch.props ? { ...n.props, ...patch.props } : n.props,
        styles: patch.styles ? { ...n.styles, ...patch.styles } : n.styles,
      })),
    }));
  },

  moveNode: (id, newParentId, newIndex) => {
    set((state) => {
      const node = findNodeById(state.nodes, id);
      if (!node) return state;
      const cleaned = removeNodeById(state.nodes, id);
      const result = insertNodeAtIndex(cleaned, newParentId, node, newIndex, cleaned);
      return { nodes: result };
    });
  },

  selectNode: (id) => set({ selectedNodeId: id }),

  setNodes: (nodes) => set({ nodes, selectedNodeId: null }),

  getNodeById: (id) => findNodeById(get().nodes, id),
}));
