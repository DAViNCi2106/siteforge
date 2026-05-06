import { generateId } from "@/lib/store";
import { BotMessageSquare, Image } from "lucide-react";
import { CanvasNode } from "@/lib/schema";

export interface AgentDefinition {
  id: string;
  type: "ai-chatbot" | "ai-image-gen";
  icon: any;
  label: string;
  description: string;
  createNode: () => CanvasNode;
}

export const agentRegistry: AgentDefinition[] = [
  {
    id: "ai-chatbot",
    type: "ai-chatbot",
    icon: BotMessageSquare,
    label: "AI Chatbot",
    description: "A fully functional chatbot widget that connects to a local Ollama or public inference API.",
    createNode: () => ({
      id: generateId(),
      type: "ai-chatbot",
      props: {
        title: "Support Assistant",
        placeholder: "Type a message...",
        systemPrompt: "You are a helpful AI assistant.",
        apiEndpoint: "https://router.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2",
        apiKey: "",
        botName: "AI Bot"
      },
      styles: {
        width: "350px",
        height: "500px",
        backgroundColor: "#1e1e24",
        borderRadius: "16px",
        border: "1px solid rgba(255,255,255,0.1)",
        boxShadow: "0 20px 40px rgba(0,0,0,0.4)",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden"
      },
      children: []
    })
  },
  {
    id: "ai-image-gen",
    type: "ai-image-gen",
    icon: Image,
    label: "Image Generator",
    description: "A widget that generates images from text prompts.",
    createNode: () => ({
      id: generateId(),
      type: "ai-image-gen",
      props: {
        title: "AI Canvas",
        placeholder: "Describe an image to generate...",
        apiEndpoint: "https://router.huggingface.co/models/stabilityai/stable-diffusion-xl-base-1.0",
        apiKey: "",
        generateButtonText: "Generate"
      },
      styles: {
        width: "400px",
        minHeight: "450px",
        backgroundColor: "#0d0d12",
        borderRadius: "16px",
        border: "1px solid rgba(255,255,255,0.05)",
        padding: "20px",
        display: "flex",
        flexDirection: "column",
        gap: "16px",
        boxShadow: "0 10px 30px rgba(0,0,0,0.5)"
      },
      children: []
    })
  }
];
