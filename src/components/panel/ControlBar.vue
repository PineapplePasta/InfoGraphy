<script lang="ts" setup>
import { Button } from '@/components/ui/button'
import { useAppStore } from '@/stores/useAppStore'
import { useI18n } from '@/composables/useI18n'

const store = useAppStore()
const { t } = useI18n()

const emit = defineEmits<{
  generate: []
}>()
</script>

<template>
  <div class="flex items-center justify-end gap-3">
    <!-- 生成按钮 -->
    <Button 
      @click="emit('generate')"
      class="h-9 px-5 text-xs font-medium shadow-sm hover:shadow-md transition-all"
      :disabled="store.isStreaming"
    >
      {{ t('generate').value || 'Generate' }}
    </Button>
  </div>
</template>
