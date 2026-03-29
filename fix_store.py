import os

store_path = r"c:\Users\SATVI\OneDrive\Desktop\Downloads\et2\langchat-slides\src\stores\useAppStore.ts"

with open(store_path, "r", encoding="utf-8") as f:
    c = f.read()

c = c.replace("const defaultLocale = 'en'|const defaultLocale = 'en'", "const defaultLocale = 'en'")
c = c.replace("<'zh' |const defaultLocale = 'en'>", "<'zh' | 'en'>")
c = c.replace("locale.value === 'zh' ?const defaultLocale = 'en' : 'zh'", "locale.value === 'zh' ? 'en' : 'zh'")

with open(store_path, "w", encoding="utf-8", newline="") as f:
    f.write(c)

print("Fixed useAppStore.ts")
