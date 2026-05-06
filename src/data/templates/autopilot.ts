import { CanvasNode } from "@/lib/schema";
import { generateId } from "@/lib/store";

export const getAutopilotNodes = (): CanvasNode[] => {
  return [
    {
      id: generateId(),
      type: "container",
      props: {},
      styles: { 
        backgroundColor: "#020617", 
        minHeight: "100vh", 
        color: "#f8fafc", 
        fontFamily: "'Inter', sans-serif" 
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
            padding: "20px 60px",
            backgroundColor: "rgba(2, 6, 23, 0.7)",
            backdropFilter: "blur(12px)",
            borderBottom: "1px solid rgba(255,255,255,0.05)",
            position: "sticky",
            top: "0",
            zIndex: "50"
          },
          children: [
            { id: generateId(), type: "text", props: { text: "Autopilot." }, styles: { fontSize: "22px", fontWeight: "900", color: "#e0f2fe", letterSpacing: "-0.5px" }, children: [] },
            {
              id: generateId(),
              type: "container",
              props: {},
              styles: { display: "flex", gap: "24px", alignItems: "center" },
              children: [
                { id: generateId(), type: "text", props: { text: "Features" }, styles: { color: "#94a3b8", fontSize: "14px", fontWeight: "500", cursor: "pointer" }, children: [] },
                { id: generateId(), type: "text", props: { text: "Pricing" }, styles: { color: "#94a3b8", fontSize: "14px", fontWeight: "500", cursor: "pointer" }, children: [] },
                { id: generateId(), type: "button", props: { text: "Start Free Trial" }, styles: { backgroundColor: "#0284c7", color: "white", padding: "10px 20px", borderRadius: "8px", fontWeight: "600", fontSize: "14px" }, children: [] }
              ]
            }
          ]
        },
        // Hero
        {
          id: generateId(),
          type: "container",
          props: {},
          styles: { 
            display: "flex", 
            flexWrap: "wrap", 
            padding: "100px 60px", 
            gap: "60px", 
            alignItems: "center", 
            maxWidth: "1300px", 
            margin: "0 auto",
            background: "radial-gradient(ellipse at top left, rgba(2, 132, 199, 0.15), transparent 50%)"
          },
          children: [
            // Left Col
            {
              id: generateId(),
              type: "container",
              props: {},
              styles: { flex: "1", display: "flex", flexDirection: "column", gap: "24px", minWidth: "350px" },
              children: [
                { id: generateId(), type: "text", props: { text: "Modernize Your Workflow with Autopilot" }, styles: { fontSize: "64px", fontWeight: "900", lineHeight: "1.05", letterSpacing: "-1.5px", color: "#f0f9ff" }, children: [] },
                { id: generateId(), type: "text", props: { text: "The ultimate workflow automation platform designed to scale with your team. Say goodbye to manual tasks and let Autopilot handle the rest." }, styles: { fontSize: "20px", color: "#94a3b8", lineHeight: "1.6", maxWidth: "500px" }, children: [] },
                {
                  id: generateId(),
                  type: "container",
                  props: {},
                  styles: { display: "flex", gap: "16px", marginTop: "20px" },
                  children: [
                    { id: generateId(), type: "button", props: { text: "Get Started Free" }, styles: { backgroundColor: "#0ea5e9", color: "#ffffff", padding: "14px 28px", borderRadius: "8px", fontWeight: "700", fontSize: "16px", boxShadow: "0 10px 20px -5px rgba(14, 165, 233, 0.4)" }, children: [] },
                    { id: generateId(), type: "button", props: { text: "Book a Demo" }, styles: { backgroundColor: "rgba(255,255,255,0.05)", color: "#f8fafc", padding: "14px 28px", borderRadius: "8px", fontWeight: "600", fontSize: "16px", border: "1px solid rgba(255,255,255,0.1)", backdropFilter: "blur(4px)" }, children: [] }
                  ]
                },
                { id: generateId(), type: "text", props: { text: "No credit card required. 14-day free trial." }, styles: { color: "#64748b", fontSize: "13px", marginTop: "8px" }, children: [] }
              ]
            },
            // Right Col Mockup
            {
              id: generateId(),
              type: "container",
              props: {},
              styles: { 
                flex: "1", 
                minWidth: "350px", 
                minHeight: "450px", 
                backgroundColor: "rgba(255,255,255,0.02)", 
                borderRadius: "24px", 
                border: "1px solid rgba(255,255,255,0.08)", 
                padding: "8px",
                boxShadow: "0 25px 50px -12px rgba(14, 165, 233, 0.25)" 
              },
              children: [
                { id: generateId(), type: "image", props: { src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000", alt: "SaaS Dashboard Mockup" }, styles: { width: "100%", height: "100%", objectFit: "cover", borderRadius: "16px" }, children: [] }
              ]
            }
          ]
        },
        // Features 
        {
          id: generateId(),
          type: "container",
          props: {},
          styles: { padding: "100px 60px", display: "flex", flexDirection: "column", alignItems: "center", gap: "60px", borderTop: "1px solid rgba(255,255,255,0.05)" },
          children: [
            {
              id: generateId(),
              type: "container",
              props: {},
              styles: { display: "flex", flexDirection: "column", alignItems: "center", gap: "16px", textAlign: "center" },
              children: [
                { id: generateId(), type: "text", props: { text: "POWERFUL FEATURES" }, styles: { color: "#38bdf8", fontSize: "14px", fontWeight: "700", letterSpacing: "2px", textTransform: "uppercase" }, children: [] },
                { id: generateId(), type: "text", props: { text: "Everything you need to automate your work" }, styles: { fontSize: "40px", fontWeight: "800", color: "#ffffff", letterSpacing: "-1px" }, children: [] }
              ]
            },
            {
              id: generateId(),
              type: "container",
              props: {},
              styles: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "32px", width: "100%", maxWidth: "1300px" },
              children: [
                {
                  id: generateId(),
                  type: "container",
                  props: {},
                  styles: { backgroundColor: "rgba(255,255,255,0.02)", padding: "40px", borderRadius: "20px", border: "1px solid rgba(255,255,255,0.05)", display: "flex", flexDirection: "column", gap: "16px" },
                  children: [
                    {
                      id: generateId(),
                      type: "container",
                      props: {},
                      styles: { width: "48px", height: "48px", borderRadius: "12px", backgroundColor: "rgba(14,165,233,0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: "#38bdf8", fontSize: "24px" },
                      children: [{ id: generateId(), type: "text", props: { text: "⚡" }, styles: {}, children: [] }]
                    },
                    { id: generateId(), type: "text", props: { text: "Lightning Fast API" }, styles: { fontSize: "20px", fontWeight: "700", color: "#f1f5f9" }, children: [] },
                    { id: generateId(), type: "text", props: { text: "Experience sub-50ms latency globally thanks to our distributed edge network architecture." }, styles: { color: "#94a3b8", lineHeight: "1.6", fontSize: "15px" }, children: [] }
                  ]
                },
                {
                  id: generateId(),
                  type: "container",
                  props: {},
                  styles: { backgroundColor: "rgba(255,255,255,0.02)", padding: "40px", borderRadius: "20px", border: "1px solid rgba(255,255,255,0.05)", display: "flex", flexDirection: "column", gap: "16px" },
                  children: [
                    {
                      id: generateId(),
                      type: "container",
                      props: {},
                      styles: { width: "48px", height: "48px", borderRadius: "12px", backgroundColor: "rgba(14,165,233,0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: "#38bdf8", fontSize: "24px" },
                      children: [{ id: generateId(), type: "text", props: { text: "🔒" }, styles: {}, children: [] }]
                    },
                    { id: generateId(), type: "text", props: { text: "Enterprise Security" }, styles: { fontSize: "20px", fontWeight: "700", color: "#f1f5f9" }, children: [] },
                    { id: generateId(), type: "text", props: { text: "SOC2 compliant workflows with end-to-end encryption at rest and in transit." }, styles: { color: "#94a3b8", lineHeight: "1.6", fontSize: "15px" }, children: [] }
                  ]
                },
                {
                  id: generateId(),
                  type: "container",
                  props: {},
                  styles: { backgroundColor: "rgba(255,255,255,0.02)", padding: "40px", borderRadius: "20px", border: "1px solid rgba(255,255,255,0.05)", display: "flex", flexDirection: "column", gap: "16px" },
                  children: [
                    {
                      id: generateId(),
                      type: "container",
                      props: {},
                      styles: { width: "48px", height: "48px", borderRadius: "12px", backgroundColor: "rgba(14,165,233,0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: "#38bdf8", fontSize: "24px" },
                      children: [{ id: generateId(), type: "text", props: { text: "📊" }, styles: {}, children: [] }]
                    },
                    { id: generateId(), type: "text", props: { text: "Advanced Analytics" }, styles: { fontSize: "20px", fontWeight: "700", color: "#f1f5f9" }, children: [] },
                    { id: generateId(), type: "text", props: { text: "Gain deep insights into your automation flows with real-time tracking." }, styles: { color: "#94a3b8", lineHeight: "1.6", fontSize: "15px" }, children: [] }
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  ];
};
