import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { endpoint, inputs, apiKey } = body;

    if (!endpoint || !inputs) {
      return NextResponse.json({ error: "Missing endpoint or inputs" }, { status: 400 });
    }

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    if (apiKey) {
      headers["Authorization"] = `Bearer ${apiKey}`;
    }

    const response = await fetch(endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify({ inputs }),
    });

    // Image endpoints return binary blob data
    const contentType = response.headers.get("content-type") || "";
    
    if (contentType.includes("image")) {
      const buffer = await response.arrayBuffer();
      return new NextResponse(buffer, {
        status: 200,
        headers: { "Content-Type": contentType },
      });
    }

    // Text/JSON endpoints
    const data = await response.json();
    return NextResponse.json(data);
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || "Proxy request failed" },
      { status: 500 }
    );
  }
}
