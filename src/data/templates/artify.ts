import { CanvasNode } from "@/lib/schema";
import { generateId } from "@/lib/store";

export const getArtifyNodes = (): CanvasNode[] => {
  return [
    {
      id: generateId(),
      type: "container",
      props: {},
      styles: { 
        background: "linear-gradient(135deg, #1e0a2d 0%, #4a0f44 50%, #17072b 100%)", 
        minHeight: "100vh", 
        color: "#ffffff", 
        fontFamily: "'Helvetica Neue', Arial, sans-serif" 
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
            padding: "40px 80px" 
          },
          children: [
            { id: generateId(), type: "text", props: { text: "Artify." }, styles: { fontSize: "36px", fontWeight: "900", color: "#ffffff", letterSpacing: "-2px" }, children: [] },
            { id: generateId(), type: "text", props: { text: "Portfolio / Agency / Contact" }, styles: { color: "#e9d5ff", fontSize: "15px", fontWeight: "500", letterSpacing: "2px", textTransform: "uppercase" }, children: [] }
          ]
        },
        // Hero Content + Images wrapper
        {
          id: generateId(),
          type: "container",
          props: {},
          styles: { 
            display: "flex", 
            flexWrap: "wrap",
            gap: "60px", 
            padding: "80px", 
            alignItems: "center"
          },
          children: [
            // Left Text Content
            {
              id: generateId(),
              type: "container",
              props: {},
              styles: { flex: "1", display: "flex", flexDirection: "column", gap: "32px", minWidth: "400px", maxWidth: "800px" },
              children: [
                { id: generateId(), type: "text", props: { text: "Create Beautiful Art with AI." }, styles: { fontSize: "96px", fontWeight: "400", fontFamily: "Georgia, serif", lineHeight: "0.95", color: "#fdf4ff", letterSpacing: "-1px" }, children: [] },
                { id: generateId(), type: "text", props: { text: "The premier canvas for digital artists, enhanced by artificial intelligence and designed for modern, luxurious web aesthetics." }, styles: { fontSize: "22px", fontFamily: "sans-serif", color: "#d8b4fe", lineHeight: "1.6", fontWeight: "300" }, children: [] },
                { id: generateId(), type: "button", props: { text: "Start Creating Now" }, styles: { backgroundColor: "#ffffff", color: "#1e0a2d", padding: "20px 50px", fontSize: "16px", fontWeight: "bold", borderRadius: "100px", alignSelf: "flex-start", marginTop: "20px", boxShadow: "0 20px 40px rgba(0,0,0,0.5)", textTransform: "uppercase", letterSpacing: "1px" }, children: [] }
              ]
            },
            // Right Asymmetrical Image Grid
            {
              id: generateId(),
              type: "container",
              props: {},
              styles: { 
                flex: "1",
                display: "grid", 
                gridTemplateColumns: "1fr 1fr", 
                gap: "24px", 
                minWidth: "400px",
                alignItems: "center"
              },
              children: [
                {
                  id: generateId(),
                  type: "container",
                  props: {},
                  styles: { display: "flex", flexDirection: "column", gap: "24px", transform: "translateY(-40px)" },
                  children: [
                    { id: generateId(), type: "image", props: { src: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800", alt: "Abstract Art" }, styles: { width: "100%", height: "450px", objectFit: "cover", borderRadius: "32px", boxShadow: "0 30px 60px rgba(0,0,0,0.6)" }, children: [] },
                    { id: generateId(), type: "image", props: { src: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=800", alt: "Fluid Art" }, styles: { width: "100%", height: "250px", objectFit: "cover", borderRadius: "32px", boxShadow: "0 30px 60px rgba(0,0,0,0.6)" }, children: [] }
                  ]
                },
                {
                  id: generateId(),
                  type: "container",
                  props: {},
                  styles: { display: "flex", flexDirection: "column", gap: "24px", transform: "translateY(40px)" },
                  children: [
                    { id: generateId(), type: "image", props: { src: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=800", alt: "Abstract Tech" }, styles: { width: "100%", height: "350px", objectFit: "cover", borderRadius: "32px", boxShadow: "0 30px 60px rgba(0,0,0,0.6)" }, children: [] },
                    { id: generateId(), type: "image", props: { src: "https://images.unsplash.com/photo-1507908708918-778587c9e563?q=80&w=800", alt: "Neon Art" }, styles: { width: "100%", height: "450px", objectFit: "cover", borderRadius: "32px", boxShadow: "0 30px 60px rgba(0,0,0,0.6)" }, children: [] }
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
