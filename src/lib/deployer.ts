import JSZip from "jszip";
import { renderToHTML } from "./renderer";
import { CanvasNode } from "./schema";

export async function deployToNetlify(nodes: CanvasNode[], token: string): Promise<string> {
  const { html, css } = renderToHTML(nodes);

  const indexHtml = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>RIN Exported Site</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
${html}
</body>
</html>`;

  const fullCss = `/* RIN Exported CSS */
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: sans-serif; background-color: #ffffff; color: #000000; }
${css}`;

  const zip = new JSZip();
  zip.file("index.html", indexHtml);
  zip.file("style.css", fullCss);

  const zipBlob = await zip.generateAsync({ type: "blob" });

  const response = await fetch("https://api.netlify.com/api/v1/sites", {
    method: "POST",
    headers: {
      "Content-Type": "application/zip",
      Authorization: `Bearer ${token}`,
    },
    body: zipBlob,
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`Netlify deploy failed: ${err}`);
  }

  const data = await response.json();
  return data.ssl_url || data.url;
}
