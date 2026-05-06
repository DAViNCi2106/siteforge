import { CanvasNode } from "@/lib/schema";
import { LayoutTemplate, AppWindow, PanelBottom } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface BlockDefinition {
  id: string;
  label: string;
  icon: LucideIcon;
  nodesFactory: () => CanvasNode;
}

export const blockRegistry: BlockDefinition[] = [
  {
    id: "hero-section",
    label: "Hero Section",
    icon: AppWindow,
    nodesFactory: () => ({
      id: "temp",
      type: "container",
      props: {},
      styles: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "80px 20px",
        backgroundColor: "#1e1e2d",
        color: "#ffffff",
        textAlign: "center",
        gap: "16px",
        width: "100%",
      },
      children: [
        {
          id: "temp-h",
          type: "header",
          props: { text: "Welcome to our Platform", level: 1 },
          styles: { fontSize: "48px", fontWeight: "800", marginBottom: "0", color: "#ffffff" },
          children: []
        },
        {
          id: "temp-p",
          type: "text",
          props: { text: "The most powerful feature-rich platform to scale your business." },
          styles: { fontSize: "18px", color: "#a0a0b0", maxWidth: "600px", marginBottom: "20px" },
          children: []
        },
        {
          id: "temp-b",
          type: "button",
          props: { text: "Get Started Now" },
          styles: { padding: "16px 32px", backgroundColor: "#6c5ce7", color: "white", borderRadius: "8px", fontWeight: "700", border: "none", cursor: "pointer" },
          children: []
        }
      ]
    } as CanvasNode)
  },
  {
    id: "feature-grid",
    label: "Feature Grid",
    icon: LayoutTemplate,
    nodesFactory: () => ({
      id: "temp-grid",
      type: "container",
      props: {},
      styles: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "24px",
        padding: "80px 40px",
        backgroundColor: "#161622",
        width: "100%"
      },
      children: Array(3).fill(null).map((_, i) => ({
        id: `temp-feat-${i}`,
        type: "container",
        props: {},
        styles: {
          padding: "24px",
          backgroundColor: "#1e1e2d",
          borderRadius: "12px",
          border: "1px solid #2a2a3d",
          display: "flex",
          flexDirection: "column",
          gap: "12px",
        },
        children: [
          {
            id: `temp-fh-${i}`,
            type: "header",
            props: { text: `Feature ${i + 1}`, level: 3 },
            styles: { fontSize: "20px", fontWeight: "600", color: "#fff", margin: "0" },
            children: []
          },
          {
            id: `temp-fp-${i}`,
            type: "text",
            props: { text: "Description of this amazing feature goes here. It provides tremendous value and efficiency." },
            styles: { fontSize: "14px", color: "#a0a0b0", lineHeight: "1.6", margin: "0" },
            children: []
          }
        ]
      }))
    } as CanvasNode)
  },
  {
    id: "footer",
    label: "Footer",
    icon: PanelBottom,
    nodesFactory: () => ({
      id: "temp-foot",
      type: "container",
      props: {},
      styles: {
        padding: "40px",
        backgroundColor: "#0d0d14",
        borderTop: "1px solid #1a1a28",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "12px"
      },
      children: [
        {
          id: "temp-tt",
          type: "text",
          props: { text: "© 2026 RIN Builder. All rights reserved." },
          styles: { color: "#8888a0", fontSize: "14px", margin: "0" },
          children: []
        }
      ]
    } as CanvasNode)
  }
];

export function getBlockDefinition(id: string): BlockDefinition | undefined {
  return blockRegistry.find(b => b.id === id);
}
