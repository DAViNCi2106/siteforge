import { CanvasNode } from "./schema";

export function renderToHTML(nodes: CanvasNode[]): { html: string; css: string; js: string } {
  let cssLines: string[] = [];
  let jsLines: string[] = [];
  
  function renderNode(node: CanvasNode): string {
    const { id, type, props, styles, children } = node;
    
    // Generate class for this node
    const className = `rin-${id.substring(0, 8)}`;
    
    // Convert styles object to CSS string
    const styleEntries = Object.entries(styles);
    if (styleEntries.length > 0) {
      const cssProps = styleEntries.map(([k, v]) => {
        // camelCase to kebab-case
        const kebab = k.replace(/[A-Z]/g, m => `-${m.toLowerCase()}`);
        return `${kebab}: ${v};`;
      }).join(' ');
      cssLines.push(`.${className} { ${cssProps} }`);
    }

    const attrs = Object.entries(props)
      .filter(([k]) => !['text', 'level', 'inputType', 'botName', 'placeholder', 'apiEndpoint', 'systemPrompt', 'title', 'generateButtonText'].includes(k))
      .map(([k, v]) => {
        if (k === 'className') return `class="${className} ${v}"`;
        return `${k}="${v}"`;
      });
      
    if (!attrs.find(a => a.startsWith('class='))) {
      attrs.push(`class="${className}"`);
    }
    
    if (type === 'input' && props.inputType) {
      attrs.push(`type="${props.inputType}"`);
    }

    const attrString = attrs.length > 0 ? ' ' + attrs.join(' ') : '';
    const innerHTML = props.text ? String(props.text) : '';
    const childrenHTML = children.map(renderNode).join('\n');
    
    switch (type) {
      case 'header':
        return `<h${props.level || 2}${attrString}>${innerHTML}</h${props.level || 2}>`;
      case 'text':
        return `<p${attrString}>${innerHTML}</p>`;
      case 'button':
        return `<button${attrString}>${innerHTML}</button>`;
      case 'image':
        return `<img${attrString} />`;
      case 'input':
        return `<input${attrString} />`;
      case 'form':
        return `<form${attrString}>\n${childrenHTML}\n</form>`;
      case 'ai-chatbot': {
        const botName = props.botName || "AI Assistant";
        const placeholder = props.placeholder || "Type a message...";
        const endpoint = props.apiEndpoint || "https://router.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2";
        const systemPrompt = props.systemPrompt || "You are a helpful AI assistant.";
        const title = props.title || "How can I help you?";

        const inputId = `chat-input-${id}`;
        const btnId = `chat-btn-${id}`;
        const msgsId = `chat-msgs-${id}`;

        const htmlStr = `
        <div style="font-family:sans-serif;width:100%;height:100%;background-color:#1e1e24;border-radius:16px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 20px 40px rgba(0,0,0,0.4);" class="${className}">
          <div style="background:rgba(0,0,0,0.4);padding:16px;border-bottom:1px solid rgba(255,255,255,0.1);display:flex;align-items:center;gap:12px;">
             <div style="width:32px;height:32px;border-radius:50%;background:rgba(59,130,246,0.2);display:flex;align-items:center;justify-content:center;color:#60a5fa;">🤖</div>
             <div>
               <div style="color:white;font-weight:500;font-size:14px;">${botName}</div>
               <div style="color:#4ade80;font-size:10px;display:flex;align-items:center;gap:4px;">
                 <span style="width:6px;height:6px;border-radius:50%;background:#4ade80;display:inline-block;"></span> Online
               </div>
             </div>
          </div>
          <div id="${msgsId}" style="flex:1;padding:16px;display:flex;flex-direction:column;gap:12px;overflow-y:auto;">
             <div style="background:rgba(255,255,255,0.1);align-self:flex-start;padding:12px;border-radius:8px;border-top-left-radius:2px;font-size:14px;color:white;max-width:85%;">
               ${title}
             </div>
          </div>
          <div style="padding:12px;border-top:1px solid rgba(255,255,255,0.1);background:rgba(0,0,0,0.2);display:flex;gap:8px;">
            <input id="${inputId}" type="text" placeholder="${placeholder}" style="flex:1;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);border-radius:999px;padding:0 16px;color:white;font-size:12px;outline:none;" />
            <button id="${btnId}" style="width:32px;height:32px;border-radius:50%;background:#2563eb;border:none;color:white;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:14px;">&#8593;</button>
          </div>
        </div>`;

        const jsStr = `
(function() {
  const input = document.getElementById('${inputId}');
  const btn = document.getElementById('${btnId}');
  const msgs = document.getElementById('${msgsId}');
  
  async function sendMessage() {
    const text = input.value.trim();
    if (!text) return;
    
    const userDiv = document.createElement('div');
    userDiv.style = "background:#2563eb;align-self:flex-end;padding:12px;border-radius:8px;border-top-right-radius:2px;font-size:14px;color:white;max-width:85%;";
    userDiv.textContent = text;
    msgs.appendChild(userDiv);
    input.value = '';
    msgs.scrollTop = msgs.scrollHeight;

    const botDiv = document.createElement('div');
    botDiv.style = "background:rgba(255,255,255,0.1);align-self:flex-start;padding:12px;border-radius:8px;border-top-left-radius:2px;font-size:14px;color:white;max-width:85%;";
    botDiv.textContent = "Thinking...";
    msgs.appendChild(botDiv);
    msgs.scrollTop = msgs.scrollHeight;

    try {
      // Automatic router translation for HuggingFace
      let fetchUrl = '${endpoint}';
      let payload = { inputs: \`${systemPrompt}\\n\\nUser: \${text}\\nAssistant:\` };
      
      const rx = /models\\/(.*)/;
      const modelMatch = fetchUrl.match(rx);
      if (modelMatch && fetchUrl.includes("router.huggingface.co")) {
        const modelId = modelMatch[1];
        fetchUrl = \`https://router.huggingface.co/hf-inference/models/\${modelId}/v1/chat/completions\`;
        payload = {
          model: modelId,
          messages: [
            { role: "system", content: \`${systemPrompt}\` },
            { role: "user", content: text }
          ],
          max_tokens: 500
        };
      }

      const response = await fetch(fetchUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer hf_xxx' }, // Demo fallback
        body: JSON.stringify(payload)
      });
      const data = await response.json();
      
      let reply = "I am unable to process that.";
      if (data.choices && data.choices[0]?.message) {
        reply = data.choices[0].message.content;
      } else if (Array.isArray(data)) {
        reply = data[0]?.generated_text || reply;
      } else if (data.error) {
        reply = data.error;
      }
      botDiv.textContent = reply;
    } catch (err) {
      botDiv.textContent = "Error connecting to AI. Check endpoint or CORS.";
    }
    msgs.scrollTop = msgs.scrollHeight;
  }
  
  if (btn) btn.addEventListener('click', sendMessage);
  if (input) input.addEventListener('keypress', (e) => { if (e.key === 'Enter') sendMessage(); });
})();`;
        jsLines.push(jsStr);
        return htmlStr;
      }
      case 'ai-image-gen': {
        const title = props.title || "AI Image Generator";
        const placeholder = props.placeholder || "Describe an image...";
        const endpoint = props.apiEndpoint || "https://router.huggingface.co/models/stabilityai/stable-diffusion-xl-base-1.0";
        const btnText = props.generateButtonText || "Generate";
        
        const inputId = `img-input-${id}`;
        const btnId = `img-btn-${id}`;
        const outId = `img-out-${id}`;

        const htmlStr = `
        <div style="font-family:sans-serif;width:100%;height:100%;background-color:#0d0d12;border-radius:16px;padding:24px;display:flex;flex-direction:column;align-items:center;text-align:center;box-shadow:0 10px 30px rgba(0,0,0,0.5);" class="${className}">
           <div style="width:64px;height:64px;border-radius:16px;background:rgba(168,85,247,0.2);color:#c084fc;display:flex;align-items:center;justify-content:center;margin-bottom:16px;font-size:24px;">✨</div>
           <h3 style="color:white;font-weight:700;font-size:18px;margin:0 0 8px 0;">${title}</h3>
           <p style="color:rgba(255,255,255,0.5);font-size:12px;margin:0 0 24px 0;">Powered by AI</p>
           
           <div style="width:100%;display:flex;gap:8px;position:relative;z-index:10;">
             <input id="${inputId}" type="text" placeholder="${placeholder}" style="flex:1;background:rgba(0,0,0,0.5);border:1px solid rgba(255,255,255,0.1);border-radius:8px;padding:8px 12px;font-size:12px;color:white;outline:none;" />
             <button id="${btnId}" style="background:#9333ea;color:white;padding:8px 16px;border-radius:8px;font-size:12px;font-weight:700;border:none;cursor:pointer;">${btnText}</button>
           </div>
           
           <div id="${outId}" style="width:100%;margin-top:16px;flex:1;border:2px dashed rgba(255,255,255,0.1);border-radius:12px;background:rgba(0,0,0,0.2);display:flex;align-items:center;justify-content:center;color:rgba(255,255,255,0.2);font-size:12px;overflow:hidden;">
             Image Output Area
           </div>
        </div>`;

        const jsStr = `
(function() {
  const input = document.getElementById('${inputId}');
  const btn = document.getElementById('${btnId}');
  const out = document.getElementById('${outId}');
  
  async function generateImage() {
    const text = input.value.trim();
    if (!text) return;
    
    btn.textContent = "Loading...";
    out.innerHTML = "Generating imagery...";

    try {
      const response = await fetch('${endpoint}', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ inputs: text })
      });
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      out.innerHTML = \`<img src="\${url}" style="width:100%;height:100%;object-fit:cover;border-radius:10px;" />\`;
    } catch (err) {
      out.innerHTML = "Error generation failed. Check CORS or Endpoint.";
    } finally {
      btn.textContent = "${btnText}";
    }
  }
  
  if (btn) btn.addEventListener('click', generateImage);
  if (input) input.addEventListener('keypress', (e) => { if (e.key === 'Enter') generateImage(); });
})();`;
        jsLines.push(jsStr);
        return htmlStr;
      }
      case 'container':
        return `<div${attrString}>\n${childrenHTML}\n</div>`;
      case 'divider':
        return `<hr${attrString} />`;
      default:
        return `<div${attrString}>\n${childrenHTML}\n</div>`;
    }
  }

  const html = nodes.map(renderNode).join('\n');
  return { html, css: cssLines.join('\n'), js: jsLines.join('\n\n') };
}
