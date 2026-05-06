const fs = require('fs');
const path = require('path');

const targetDir = 'c:/Project/rin/public/templates';
if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

fs.copyFileSync('C:\\Users\\harsh\\.gemini\\antigravity\\brain\\65d01778-9183-4e15-a2bc-140399b74daa\\template_autopilot_1774283995620.png', path.join(targetDir, 'autopilot.png'));
fs.copyFileSync('C:\\Users\\harsh\\.gemini\\antigravity\\brain\\65d01778-9183-4e15-a2bc-140399b74daa\\template_ai_vision_1774284012912.png', path.join(targetDir, 'ai_vision.png'));
fs.copyFileSync('C:\\Users\\harsh\\.gemini\\antigravity\\brain\\65d01778-9183-4e15-a2bc-140399b74daa\\template_creative_portfolio_1774284031450.png', path.join(targetDir, 'portfolio.png'));
fs.copyFileSync('C:\\Users\\harsh\\.gemini\\antigravity\\brain\\65d01778-9183-4e15-a2bc-140399b74daa\\template_blank_1774284050079.png', path.join(targetDir, 'blank.png'));
console.log("Images copied!");
