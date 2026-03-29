import os

file_path = r"c:\Users\SATVI\OneDrive\Desktop\Downloads\et2\langchat-slides\src\components\layout\Header.vue"

with open(file_path, "r", encoding="utf-8") as f:
    lines = f.readlines()

# Delete lines 22 through 62 (indices 21 through 61)
del lines[21:62]

with open(file_path, "w", encoding="utf-8") as f:
    f.writelines(lines)

print("Header navigation menu and Github removed successfully.")
