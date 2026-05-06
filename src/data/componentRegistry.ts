import type { ComponentType, CanvasNode } from "@/lib/schema";
import {
  Type,
  MousePointerClick,
  Image,
  FormInput,
  TextCursorInput,
  LayoutPanelTop,
  Minus,
  Heading1,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface ComponentDefinition {
  type: ComponentType;
  label: string;
  icon: LucideIcon;
  /** Create a new node with sensible defaults */
  createNode: (id: string) => CanvasNode;
  /** Whether this component can contain children */
  isContainer: boolean;
}

export const componentRegistry: ComponentDefinition[] = [
  {
    type: "header",
    label: "Header",
    icon: Heading1,
    isContainer: false,
    createNode: (id) => ({
      id,
      type: "header",
      props: { text: "Heading", level: 2 },
      styles: {
        fontSize: "28px",
        fontWeight: "700",
        color: "#ffffff",
        marginBottom: "12px",
      },
      children: [],
    }),
  },
  {
    type: "text",
    label: "Text",
    icon: Type,
    isContainer: false,
    createNode: (id) => ({
      id,
      type: "text",
      props: { text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
      styles: {
        fontSize: "16px",
        color: "#d1d5db",
        lineHeight: "1.6",
        marginBottom: "8px",
      },
      children: [],
    }),
  },
  {
    type: "button",
    label: "Button",
    icon: MousePointerClick,
    isContainer: false,
    createNode: (id) => ({
      id,
      type: "button",
      props: { text: "Click Me", href: "#" },
      styles: {
        padding: "12px 24px",
        backgroundColor: "#6c5ce7",
        color: "#ffffff",
        borderRadius: "8px",
        fontWeight: "600",
        fontSize: "14px",
        border: "none",
        cursor: "pointer",
        display: "inline-block",
        marginBottom: "8px",
      },
      children: [],
    }),
  },
  {
    type: "image",
    label: "Image",
    icon: Image,
    isContainer: false,
    createNode: (id) => ({
      id,
      type: "image",
      props: {
        src: "https://placehold.co/600x300/1a1a28/6c5ce7?text=Image",
        alt: "Placeholder image",
      },
      styles: {
        width: "100%",
        maxWidth: "600px",
        borderRadius: "8px",
        marginBottom: "8px",
      },
      children: [],
    }),
  },
  {
    type: "form",
    label: "Form",
    icon: FormInput,
    isContainer: true,
    createNode: (id) => ({
      id,
      type: "form",
      props: { action: "#", method: "POST" },
      styles: {
        display: "flex",
        flexDirection: "column",
        gap: "12px",
        padding: "20px",
        backgroundColor: "rgba(255,255,255,0.03)",
        borderRadius: "12px",
        border: "1px solid rgba(255,255,255,0.06)",
        marginBottom: "8px",
      },
      children: [],
    }),
  },
  {
    type: "input",
    label: "Input",
    icon: TextCursorInput,
    isContainer: false,
    createNode: (id) => ({
      id,
      type: "input",
      props: { placeholder: "Enter text…", inputType: "text", name: "field" },
      styles: {
        padding: "10px 14px",
        backgroundColor: "rgba(255,255,255,0.05)",
        border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: "8px",
        color: "#ffffff",
        fontSize: "14px",
        marginBottom: "8px",
      },
      children: [],
    }),
  },
  {
    type: "container",
    label: "Container",
    icon: LayoutPanelTop,
    isContainer: true,
    createNode: (id) => ({
      id,
      type: "container",
      props: {},
      styles: {
        padding: "20px",
        backgroundColor: "rgba(255,255,255,0.02)",
        borderRadius: "12px",
        border: "1px dashed rgba(255,255,255,0.08)",
        minHeight: "80px",
        marginBottom: "8px",
      },
      children: [],
    }),
  },
  {
    type: "divider",
    label: "Divider",
    icon: Minus,
    isContainer: false,
    createNode: (id) => ({
      id,
      type: "divider",
      props: {},
      styles: {
        height: "1px",
        backgroundColor: "rgba(255,255,255,0.1)",
        margin: "16px 0",
        width: "100%",
      },
      children: [],
    }),
  },
];

export function getDefinition(type: ComponentType): ComponentDefinition | undefined {
  return componentRegistry.find((c) => c.type === type);
}
