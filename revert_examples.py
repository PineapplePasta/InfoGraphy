import os

base_dir = r"c:\Users\SATVI\OneDrive\Desktop\Downloads\et2\langchat-slides"

# 1. en.json
en_json = os.path.join(base_dir, "src/locales/en.json")
with open(en_json, "r", encoding="utf-8") as f:
    c = f.read()

c = c.replace('"互联网技术演进史"', '"Internet Technology Evolution"')
c = c.replace('"AIGC技术前沿与发展趋势"', '"AIGC Technology Frontiers and Development Trends"')
c = c.replace('"人工智能在医疗健康领域的应用"', '"AI Applications in Healthcare"')
c = c.replace('"全球气候变化与可持续发展"', '"Global Climate Change and Sustainable Development"')
c = c.replace('"Web3与区块链技术革新"', '"Web3 and Blockchain Innovation"')
c = c.replace('"云计算架构设计最佳实践"', '"Best Practices in Cloud Architecture Design"')

with open(en_json, "w", encoding="utf-8", newline="") as f:
    f.write(c)

# 2. ExampleGenerator.vue
eg = os.path.join(base_dir, "src/examples/ExampleGenerator.vue")
with open(eg, "r", encoding="utf-8") as f:
    c = f.read()

# Fix the dropdown main string and button string
c = c.replace("'示例'", "'Example'")
c = c.replace("选择示例", "Select Example")

with open(eg, "w", encoding="utf-8", newline="") as f:
    f.write(c)

print("Reverted to full English")
