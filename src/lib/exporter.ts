import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import { renderToHTML } from './renderer';
import { CanvasNode } from './schema';

export async function exportToZip(nodes: CanvasNode[]) {
  const { html, css, js } = renderToHTML(nodes);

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
<script src="script.js"></script>
</body>
</html>`;

  const zip = new JSZip();
  zip.file("index.html", indexHtml);
  zip.file("script.js", js);
  
  // Basic reset + generated CSS
  const fullCss = `/* RIN Exported CSS */
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: sans-serif; background-color: #ffffff; color: #000000; }
${css}
`;
  zip.file("style.css", fullCss);

  const content = await zip.generateAsync({ type: "blob" });
  saveAs(content, "rin-website-export.zip");
}
