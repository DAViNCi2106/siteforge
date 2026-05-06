// Canvas JSON Schema — the single source of truth for the editor state.

export type ComponentType =
  | "header"
  | "text"
  | "button"
  | "image"
  | "form"
  | "input"
  | "container"
  | "divider"
  | "ai-chatbot"
  | "ai-image-gen";

export interface CanvasNode {
  /** Unique identifier (UUID) */
  id: string;
  /** Component type from the registry */
  type: ComponentType;
  /** Component-specific props (text content, src, placeholder …) */
  props: Record<string, unknown>;
  /** CSS-in-JS style map applied inline */
  styles: Record<string, string>;
  /** Nested children — only meaningful for containers / forms */
  children: CanvasNode[];
}

export interface CanvasState {
  /** Ordered list of root-level canvas nodes */
  nodes: CanvasNode[];
  /** Currently selected node id (null = nothing selected) */
  selectedNodeId: string | null;
}

/** Default empty state */
export const EMPTY_CANVAS: CanvasState = {
  nodes: [],
  selectedNodeId: null,
};
