import { CanvasNode } from "@/lib/schema";
import { generateId } from "@/lib/store";

export const getSynapseNodes = (): CanvasNode[] => {
  return [
    {
      id: generateId(),
      type: "container",
      props: {},
      styles: { 
        backgroundColor: "#000000", 
        minHeight: "100vh", 
        color: "#ffffff", 
        fontFamily: "'JetBrains Mono', monospace",
        background: "radial-gradient(circle at 50% -20%, rgba(34, 197, 94, 0.15) 0%, rgba(0, 0, 0, 1) 60%)"
      },
      children: [
        // Navbar
        {
          id: generateId(),
          type: "container",
          props: {},
          styles: { 
            display: "flex", 
            justifyContent: "space-between", 
            alignItems: "center", 
            padding: "24px 60px",
            borderBottom: "1px solid rgba(34, 197, 94, 0.1)"
          },
          children: [
            { id: generateId(), type: "text", props: { text: "<Synapse.AI/>" }, styles: { fontSize: "24px", fontWeight: "bold", color: "#4ade80", letterSpacing: "-1px", textShadow: "0 0 20px rgba(74, 222, 128, 0.5)" }, children: [] },
            {
              id: generateId(),
              type: "container",
              props: {},
              styles: { display: "flex", gap: "32px", alignItems: "center" },
              children: [
                { id: generateId(), type: "text", props: { text: "Documentation" }, styles: { color: "#a3e635", cursor: "pointer", fontSize: "14px" }, children: [] },
                { id: generateId(), type: "text", props: { text: "API Reference" }, styles: { color: "#a3e635", cursor: "pointer", fontSize: "14px" }, children: [] },
                { id: generateId(), type: "text", props: { text: "Login →" }, styles: { color: "#ffffff", cursor: "pointer", fontSize: "14px", fontWeight: "bold" }, children: [] }
              ]
            }
          ]
        },
        // Center Hero
        {
          id: generateId(),
          type: "container",
          props: {},
          styles: { 
            display: "flex", 
            flexDirection: "column", 
            alignItems: "center", 
            gap: "32px", 
            padding: "120px 20px", 
            textAlign: "center", 
            maxWidth: "1000px", 
            margin: "0 auto" 
          },
          children: [
            { id: generateId(), type: "text", props: { text: "INTELLIGENCE, AMPLIFIED." }, styles: { fontSize: "13px", color: "#4ade80", letterSpacing: "6px", border: "1px solid rgba(22, 101, 52, 0.8)", padding: "10px 20px", borderRadius: "100px", backgroundColor: "rgba(22, 101, 52, 0.15)" }, children: [] },
            { id: generateId(), type: "text", props: { text: "Shaping Tomorrow's Intelligence" }, styles: { fontSize: "84px", fontFamily: "sans-serif", fontWeight: "900", lineHeight: "1.0", letterSpacing: "-2px", background: "linear-gradient(to right, #4ade80, #38bdf8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }, children: [] },
            { id: generateId(), type: "text", props: { text: "Harness the power of neural networks to automate your most complex workflows smoothly. Deploy our GPT-optimized edge nodes instantly." }, styles: { fontSize: "22px", fontFamily: "sans-serif", color: "#9ca3af", maxWidth: "750px", lineHeight: "1.6" }, children: [] },
            {
              id: generateId(),
              type: "container",
              props: {},
              styles: { display: "flex", gap: "24px", marginTop: "24px" },
              children: [
                { id: generateId(), type: "button", props: { text: "Initialize Core Session" }, styles: { backgroundColor: "#22c55e", color: "#000000", padding: "18px 40px", fontSize: "16px", fontWeight: "bold", borderRadius: "8px", boxShadow: "0 0 50px rgba(34, 197, 94, 0.4)", cursor: "pointer" }, children: [] },
                { id: generateId(), type: "button", props: { text: "Read the Docs" }, styles: { backgroundColor: "transparent", color: "#4ade80", border: "1px solid rgba(34,197,94,0.4)", padding: "18px 40px", fontSize: "16px", fontWeight: "bold", borderRadius: "8px", cursor: "pointer" }, children: [] }
              ]
            }
          ]
        },
        // Terminal Code Mockup
        {
          id: generateId(),
          type: "container",
          props: {},
          styles: { 
            maxWidth: "850px", 
            margin: "0 auto 120px auto", 
            backgroundColor: "rgba(10, 15, 20, 0.8)", 
            borderRadius: "16px", 
            border: "1px solid rgba(34, 197, 94, 0.2)", 
            boxShadow: "0 30px 60px rgba(34, 197, 94, 0.1)",
            overflow: "hidden"
          },
          children: [
            // Mac-like title bar
            {
              id: generateId(),
              type: "container",
              props: {},
              styles: { display: "flex", gap: "8px", padding: "16px 24px", borderBottom: "1px solid rgba(255,255,255,0.05)", backgroundColor: "rgba(255,255,255,0.02)" },
              children: [
                { id: generateId(), type: "container", props: {}, styles: { width: "12px", height: "12px", borderRadius: "50%", backgroundColor: "#ef4444" }, children: [] },
                { id: generateId(), type: "container", props: {}, styles: { width: "12px", height: "12px", borderRadius: "50%", backgroundColor: "#eab308" }, children: [] },
                { id: generateId(), type: "container", props: {}, styles: { width: "12px", height: "12px", borderRadius: "50%", backgroundColor: "#22c55e" }, children: [] },
              ]
            },
            // Terminal Content
            {
              id: generateId(),
              type: "container",
              props: {},
              styles: { padding: "32px", display: "flex", flexDirection: "column", gap: "8px" },
              children: [
                { id: generateId(), type: "text", props: { text: "$ npm install @synapse/core" }, styles: { color: "#ffffff", fontSize: "16px" }, children: [] },
                { id: generateId(), type: "text", props: { text: "✔ Installation complete in 2.1s" }, styles: { color: "#9ca3af", fontSize: "16px" }, children: [] },
                { id: generateId(), type: "text", props: { text: "$ synapse init --model=gpt-5 --edge" }, styles: { color: "#ffffff", fontSize: "16px", marginTop: "16px" }, children: [] },
                { id: generateId(), type: "text", props: { text: "[SUCCESS] Synapse neural nodes connected and listening on port 8080. Awaiting instructions..." }, styles: { color: "#4ade80", fontSize: "16px", marginTop: "8px" }, children: [] }
              ]
            }
          ]
        }
      ]
    }
  ];
};
