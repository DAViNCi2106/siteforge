import { CanvasNode } from "@/lib/schema";
import { cloneWithNewIds } from "@/lib/store";
import { getAutopilotNodes } from "./templates/autopilot";
import { getSynapseNodes } from "./templates/synapse";
import { getArtifyNodes } from "./templates/artify";

export interface TemplateDefinition {
  id: string;
  label: string;
  description: string;
  image: string;
  category: string;
  nodesFactory: () => CanvasNode[];
}

export const templateRegistry: TemplateDefinition[] = [
  {
    id: "autopilot",
    label: "Autopilot",
    description: "Transform your business with modern automation. A pristine SaaS dashboard aesthetic.",
    image: "/templates/autopilot.png",
    category: "SaaS",
    nodesFactory: () => getAutopilotNodes().map(cloneWithNewIds)
  },
  {
    id: "synapse-ai",
    label: "SynapseAI",
    description: "Transform your marketing with AI-powered Intelligence. Deep neon aesthetics.",
    image: "/templates/ai_vision.png",
    category: "AI & Tech",
    nodesFactory: () => getSynapseNodes().map(cloneWithNewIds)
  },
  {
    id: "artify",
    label: "Artify Studio",
    description: "Create beautiful art with artificial intelligence. Perfect for creative portfolios.",
    image: "/templates/portfolio.png",
    category: "Creative",
    nodesFactory: () => getArtifyNodes().map(cloneWithNewIds)
  },
  {
    id: "blank",
    label: "Blank Canvas",
    description: "Start plotting your ideas from scratch.",
    image: "/templates/blank.png",
    category: "Basic",
    nodesFactory: () => []
  }
];

export function getTemplateDefinition(id: string): TemplateDefinition | undefined {
  return templateRegistry.find(t => t.id === id);
}
