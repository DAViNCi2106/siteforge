import re
import glob

def patch_file(fpath):
    with open(fpath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # We want to find nodes that end directly after the styles block.
    # Pattern: styles: { ... } }
    # This specifically targets leaf components like text, button, image
    # Note: re.sub with r'styles:\s*(\{.*?\})\s*\}' won't work perfectly if there's nested braces.
    # But our styles objects have no nested braces.
    
    new_content = re.sub(r'styles:\s*(\{[^}]*\})\s*\}', r'styles: \1, children: [] }', content)
    
    with open(fpath, 'w', encoding='utf-8') as f:
        f.write(new_content)

for fpath in glob.glob('c:/Project/rin/src/data/templates/*.ts'):
    patch_file(fpath)
    
print("All templates patched with children: []")
