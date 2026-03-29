import { ref } from 'vue'
import { useAppStore } from '@/stores/useAppStore'
import { useAI } from '@/api/ai'
import { useThrottleFn } from '@vueuse/core'
import type { Slide } from '@/types'

export function useSlideGenerator() {
  const store = useAppStore()
  const { streamChat } = useAI()

  const currentEditingPage = ref(0)

  // Remove markdown code block markers
  function cleanMarkdownCode(content: string): string {
    let cleaned = content.replace(/^```\w*\n?/gm, '')
    cleaned = cleaned.replace(/\n?```$/gm, '')
    return cleaned
  }

  const throttledUpdate = useThrottleFn((slidesStr: string[]) => {
    updateAllSlides(slidesStr)
  }, 100)

  async function generateSlides(prompt: string) {
    store.isStreaming = true

    try {
      const config = {
        apiKey: store.apiKey,
        baseUrl: store.baseUrl,
        model: store.model
      }

      const pagePrompt = `请根据以下主题自动决定幻灯片数量并生成内容。幻灯片之间请用 ---SLIDE--- 分隔。\n\n内容：${prompt}`

      const pageMessages = [
        { role: 'user', content: pagePrompt }
      ]

      const stream = streamChat(pageMessages, config)
      let fullContent = ''

      for await (const chunk of stream) {
        fullContent += chunk
        
        let cleanedContent = cleanMarkdownCode(fullContent)
        const slidesStr = cleanedContent.split(/---SLIDE---/i).map(s => s.trim()).filter(s => s)
        
        if (slidesStr.length > 0) {
           throttledUpdate(slidesStr)
           store.currentSlideIndex = slidesStr.length - 1
           currentEditingPage.value = slidesStr.length - 1
        }
      }

      let cleanedContent = cleanMarkdownCode(fullContent)
      const slidesStr = cleanedContent.split(/---SLIDE---/i).map(s => s.trim()).filter(s => s)
      updateAllSlides(slidesStr)

    } catch (error: any) {
      console.error('Stream error:', error)
      throw error
    } finally {
      store.isStreaming = false
    }
  }

  function updateAllSlides(slidesStr: string[]) {
    const newSlides: Slide[] = []
    
    for (let i = 0; i < slidesStr.length; i++) {
      const slideBody = slidesStr[i].trim()
      if (slideBody && slideBody.length > 5) {
        const existingId = store.slides[i]?.id
        newSlides.push({
          id: existingId || `slide-${Date.now()}-${i}`,
          content: slideBody,
          syntax: slideBody,
          title: ''
        })
      }
    }
    
    if (newSlides.length > 0) {
      store.setSlides(newSlides)
    }
  }

  function handleSend() {
    if (!store.inputPrompt.trim() || store.isStreaming) return
    
    store.clearSlides()
    generateSlides(store.inputPrompt)
    store.inputPrompt = ''
  }

  return {
    currentEditingPage,
    generateSlides,
    handleSend
  }
}
