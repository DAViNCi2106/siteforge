@echo off
if not exist "c:\Project\rin\public\templates" mkdir "c:\Project\rin\public\templates"
echo Copying templates...
copy "C:\Users\harsh\.gemini\antigravity\brain\65d01778-9183-4e15-a2bc-140399b74daa\template_autopilot*.png" "c:\Project\rin\public\templates\autopilot.png"
copy "C:\Users\harsh\.gemini\antigravity\brain\65d01778-9183-4e15-a2bc-140399b74daa\template_ai_vision*.png" "c:\Project\rin\public\templates\ai_vision.png"
copy "C:\Users\harsh\.gemini\antigravity\brain\65d01778-9183-4e15-a2bc-140399b74daa\template_creative_portfolio*.png" "c:\Project\rin\public\templates\portfolio.png"
copy "C:\Users\harsh\.gemini\antigravity\brain\65d01778-9183-4e15-a2bc-140399b74daa\template_blank*.png" "c:\Project\rin\public\templates\blank.png"
echo Done!
