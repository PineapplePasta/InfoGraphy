import os

base_path = r"c:\Users\SATVI\OneDrive\Desktop\Downloads\et2\langchat-slides"

# Update Header.vue
header_path = os.path.join(base_path, "src", "components", "layout", "Header.vue")
with open(header_path, "r", encoding="utf-8") as f:
    header_content = f.read()

header_content = header_content.replace('src="/favicon.ico"', 'src="/logo.png"')

with open(header_path, "w", encoding="utf-8") as f:
    f.write(header_content)

# Update index.html
index_path = os.path.join(base_path, "index.html")
with open(index_path, "r", encoding="utf-8") as f:
    index_content = f.read()

index_content = index_content.replace('href="/favicon.ico"', 'href="/logo.png"')

with open(index_path, "w", encoding="utf-8") as f:
    f.write(index_content)

print("Icons updated successfully!")
