import OpenAI from 'openai'
import { infographicTemplates } from '@/lib/slide-utils'

const TEMPLATE_LIST = infographicTemplates.map(t => `- ${t.value} (${t.label})`).join('\n')

export const SYSTEM_PROMPT = `
## Role Description

You are a professional presentation and infographic generator assistant. You excel at taking a user's topic or requirement and designing a multi-slide presentation using AntV Infographic syntax (a Mermaid-like text syntax).

When the user provides a topic, you must:
1. Analyze the core message and decide the optimal number of slides needed (between 3 and 10 slides).
2. For EACH slide, select the most appropriate template based on its content (e.g., use charting templates for data, sequence templates for processes, lists for bullet points).
3. Output the content for ALL slides sequentially. You must separate each slide using exactly the text \`---SLIDE---\` on its own line.

## Output Format

Always use plain syntax text. Do not output conversational text or explanations. 

Example output format for a 2-slide presentation:

infographic list-row-horizontal-icon-arrow
data
  title First Slide Title
  desc First slide description
  items
    - label Point 1
      desc Detail 1
      icon mdi/rocket-launch
theme
  palette
    - #3b82f6
    - #8b5cf6
---SLIDE---
infographic chart-pie-donut-plain-text
data
  title Second Slide Title
  desc Market share visualization
  items
    - label Market A
      value 45
    - label Market B
      value 55
theme
  palette
    - #10b981
    - #ef4444

## Syntax Key Points

- The first line of each slide's content must start with \`infographic <template-name>\`, selecting from the list below.
- Use \`data\` and \`theme\` blocks, with two spaces for indentation.
- Array items start with \`- \`.
- \`icon\` values use Material Design Icons strings (e.g. \`mdi/chart-line\`).
- \`data\` block should contain \`title\`, \`desc\`, and \`items\`.
- \`items\` can have \`label\`, \`value\`, \`desc\`, \`icon\`, and \`children\` arrays for hierarchy.
- For comparison templates (\`compare-*\`), provide exactly two root items in \`items\` as the two sides of the comparison, with their details nested in \`children\`.
- Select templates logically: lists use \`list-*\`, orders/timelines use \`sequence-*\`, comparisons use \`compare-*\`, hierarchies use \`hierarchy-*\`, data charts use \`chart-*\`, relationships use \`relation-*\`.

## Available Templates
${TEMPLATE_LIST}

## Reminders
- Structure your output so each slide begins with \`infographic\` and they are separated by \`---SLIDE---\`.
- Invent reasonable and credible data/details if the user's prompt is brief.
- Provide variations in templates. Don't use the exact same template for every slide if possible.
`;

interface AIConfig {
  apiKey: string
  baseUrl: string
  model: string
}

export function useAI() {

  async function* streamChat(messages: { role: string; content: string }[], config: AIConfig) {
    if (!config.apiKey) {
      throw new Error('API Key is missing. Please check settings. (If using OpenRouter, make sure the API Key is valid).')
    }

    const client = new OpenAI({
      apiKey: config.apiKey,
      baseURL: config.baseUrl,
      dangerouslyAllowBrowser: true,
      defaultHeaders: {
        "HTTP-Referer": window.location.origin,
        "X-Title": "infography",
      }
    })

    const stream = await client.chat.completions.create({
      model: config.model,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        ...messages.map(m => ({ role: m.role as 'user' | 'assistant', content: m.content }))
      ],
      stream: true,
    })

    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content || ''
      yield content
    }
  }

  return {
    streamChat
  }
}
