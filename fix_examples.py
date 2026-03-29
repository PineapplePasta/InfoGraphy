import os
import re

base_dir = r"c:\Users\SATVI\OneDrive\Desktop\Downloads\et2\langchat-slides"

# 1. en.json
en_json = os.path.join(base_dir, "src/locales/en.json")
with open(en_json, "r", encoding="utf-8") as f:
    c = f.read()

c = c.replace('"Internet Technology Evolution"', '"互联网技术演进史"')
c = c.replace('"AIGC Technology Frontiers and Development Trends"', '"AIGC技术前沿与发展趋势"')
c = c.replace('"AI Applications in Healthcare"', '"人工智能在医疗健康领域的应用"')
c = c.replace('"Global Climate Change and Sustainable Development"', '"全球气候变化与可持续发展"')
c = c.replace('"Web3 and Blockchain Innovation"', '"Web3与区块链技术革新"')
c = c.replace('"Best Practices in Cloud Architecture Design"', '"云计算架构设计最佳实践"')

with open(en_json, "w", encoding="utf-8", newline="") as f:
    f.write(c)

# 2. ExampleGenerator.vue
eg = os.path.join(base_dir, "src/examples/ExampleGenerator.vue")
with open(eg, "r", encoding="utf-8") as f:
    c = f.read()
    
c = c.replace("'Example'", "'示例'")

with open(eg, "w", encoding="utf-8", newline="") as f:
    f.write(c)

print("Examples localization complete")
