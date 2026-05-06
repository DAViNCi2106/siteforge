import os
import shutil

os.makedirs('c:/Project/rin/public/templates', exist_ok=True)
shutil.copy('C:\\Users\\harsh\\.gemini\\antigravity\\brain\\65d01778-9183-4e15-a2bc-140399b74daa\\template_autopilot_1774283995620.png', 'c:/Project/rin/public/templates/autopilot.png')
shutil.copy('C:\\Users\\harsh\\.gemini\\antigravity\\brain\\65d01778-9183-4e15-a2bc-140399b74daa\\template_ai_vision_1774284012912.png', 'c:/Project/rin/public/templates/ai_vision.png')
shutil.copy('C:\\Users\\harsh\\.gemini\\antigravity\\brain\\65d01778-9183-4e15-a2bc-140399b74daa\\template_creative_portfolio_1774284031450.png', 'c:/Project/rin/public/templates/portfolio.png')
shutil.copy('C:\\Users\\harsh\\.gemini\\antigravity\\brain\\65d01778-9183-4e15-a2bc-140399b74daa\\template_blank_1774284050079.png', 'c:/Project/rin/public/templates/blank.png')
print("Templates seeded successfully!")
