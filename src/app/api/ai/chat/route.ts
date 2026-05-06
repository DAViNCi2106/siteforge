import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { endpoint, messages, apiKey, systemPrompt } = body;

    if (!endpoint || !messages) {
      return NextResponse.json({ error: "Missing endpoint or messages" }, { status: 400 });
    }

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    if (apiKey) {
      headers["Authorization"] = `Bearer ${apiKey}`;
    }

    // HuggingFace Router translation
    let fetchUrl = endpoint;
    let reqBody: any = { inputs: messages[messages.length - 1].content };

    const rx = /models\/(.*)/;
    const modelMatch = endpoint.match(rx);
    if (modelMatch && endpoint.includes("router.huggingface.co")) {
      const modelId = modelMatch[1];
      // Construct exact OpenAI compatible path on API Inference (the router automatically supports /v1 suffix directly on the model endpoint)
      fetchUrl = `https://router.huggingface.co/hf-inference/models/${modelId}/v1/chat/completions`;
      
      const chatMessages = [];
      if (systemPrompt) {
        chatMessages.push({ role: "system", content: systemPrompt });
      }
      chatMessages.push(...messages);

      reqBody = {
        model: modelId,
        messages: chatMessages,
        max_tokens: 500
      };
    }

    const response = await fetch(fetchUrl, {
      method: "POST",
      headers,
      body: JSON.stringify(reqBody),
    });

    const data = await response.json();
    
    // Extract reply from OpenAI format or generic formats
    if (data.choices && data.choices[0]?.message) {
      return NextResponse.json({ reply: data.choices[0].message.content });
    } else if (Array.isArray(data)) {
      return NextResponse.json({ reply: data[0]?.generated_text });
    } else if (data.error) {
      return NextResponse.json({ error: data.error }, { status: 500 });
    }
    
    return NextResponse.json(data);
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || "Proxy request failed" },
      { status: 500 }
    );
  }
}
