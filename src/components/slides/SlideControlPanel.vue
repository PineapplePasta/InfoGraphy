<script lang="ts" setup>
import { PromptInput, ControlBar, CodeEditor } from '@/components/panel'
import { useSlideGenerator } from '@/composables/useSlideGenerator'
import { useAppStore } from '@/stores/useAppStore'

const store = useAppStore()

const {
  currentEditingPage,
  handleSend
} = useSlideGenerator()
</script>

<template>
  <div class="flex flex-col h-full gap-3 p-4">
    <!-- 输入区域 -->
    <div class="shrink-0 space-y-3">
      <PromptInput v-model="store.inputPrompt" />
      <ControlBar 
        @generate="handleSend"
      />
    </div>

    <!-- 代码编辑器区域 -->
    <div class="flex-1">
      <CodeEditor v-model:current-page="currentEditingPage" />
    </div>
  </div>
</template>
