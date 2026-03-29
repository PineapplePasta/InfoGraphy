<script lang="ts" setup>
import SettingsDialog from './SettingsDialog.vue'
import ExampleGenerator from '@/examples/ExampleGenerator.vue'
import {Button} from '@/components/ui/button'
import {Moon, Sun} from 'lucide-vue-next'
import {useAppStore} from '@/stores/useAppStore'
import {useI18n} from '@/composables/useI18n'

const store = useAppStore()
const { t } = useI18n()
</script>

<template>
  <header class="flex h-16 items-center justify-between px-6 bg-card border-b border-border/50 shrink-0 z-10 transition-colors duration-300">
    <div class="flex items-center gap-2 font-bold text-lg tracking-tight">
      <img alt="Logo" class="h-8 w-8 rounded-lg" src="/logo.png" />
      <span class="">infography</span>
    </div>
    <div class="flex items-center gap-2">
      <ExampleGenerator />
      <div class="h-4 w-px bg-border/50"></div>
      
      <div class="flex items-center gap-2">
        <Button 
          class="rounded-full"
          size="icon" 
          variant="ghost"
          @click="store.toggleDark()"
        >
          <Moon v-if="store.isDark" class="h-4 w-4" />
          <Sun v-else class="h-4 w-4" />
        </Button>

        <SettingsDialog />
      </div>
    </div>
  </header>
</template>
