import os
import re

base_dir = r"c:\Users\SATVI\OneDrive\Desktop\Downloads\et2\langchat-slides"

# 1. index.html
with open(os.path.join(base_dir, "index.html"), "r", encoding="utf-8") as f:
    c = f.read()
c = c.replace("<title>LangChat Slides Preview</title>", "<title>infography Preview</title>")
with open(os.path.join(base_dir, "index.html"), "w", encoding="utf-8", newline="") as f:
    f.write(c)

# 2. Header.vue
header_path = os.path.join(base_dir, "src/components/layout/Header.vue")
with open(header_path, "r", encoding="utf-8") as f:
    c = f.read()
c = c.replace("LangChat Slides", "infography")

# Remove Github, Document, and LangChat dropdown block
c = re.sub(r'<Button as-child variant="ghost">.*?<div class="h-4 w-px bg-border/50"></div>\s+', '', c, flags=re.DOTALL)

# Remove Language switcher
c = re.sub(r'<Button\s*:[^>]*?t\(\'switchToEnglish\'\)[^>]*?@click="store\.toggleLocale"[^>]*?>\s*<Languages class="h-4 w-4" />\s*</Button>\s+', '', c, flags=re.DOTALL)

# Fix imports in Header.vue
c = c.replace("import {BookText, Github, Languages, Moon, Sun} from 'lucide-vue-next'", "import {Moon, Sun} from 'lucide-vue-next'")
c = re.sub(r"import\s*\{\s*NavigationMenu[^\}]*\}\s*from\s*'@/components/ui/navigation-menu'\s*", "", c)

with open(header_path, "w", encoding="utf-8", newline="") as f:
    f.write(c)

# 3. locales
for locale in ["en.json", "zh.json"]:
    fpath = os.path.join(base_dir, "src/locales", locale)
    with open(fpath, "r", encoding="utf-8") as f:
        c = f.read()
    c = c.replace('"LangChat Slides"', '"infography"')
    c = c.replace('"LangChat 幻灯片"', '"infography"')
    c = c.replace('"Welcome to LangChat Slides"', '"Welcome to infography"')
    c = c.replace('"欢迎使用 LangChat Slides"', '"欢迎使用 infography"')
    with open(fpath, "w", encoding="utf-8", newline="") as f:
        f.write(c)

# 4. useAppStore.ts
store_path = os.path.join(base_dir, "src/stores/useAppStore.ts")
with open(store_path, "r", encoding="utf-8") as f:
    c = f.read()
c = c.replace("新幻灯片", "New Slide")
c = c.replace("幻灯片描述", "Slide description")
c = c.replace("项目 1", "Item 1")
c = c.replace("描述 1", "Description 1")
c = re.sub(r"const defaultLocale = .*? as 'zh' | 'en'", "const defaultLocale = 'en'", c)
with open(store_path, "w", encoding="utf-8", newline="") as f:
    f.write(c)

print("Updates completed successfully.")
