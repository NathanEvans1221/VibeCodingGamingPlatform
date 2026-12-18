<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="base-modal-backdrop"
      role="dialog"
      aria-modal="true"
      :aria-labelledby="labelledBy"
      @click.self="emit('close')"
    >
      <div
        ref="panelRef"
        :class="['base-modal-panel', panelClass]"
        :style="maxWidth ? { maxWidth } : undefined"
        tabindex="-1"
      >
        <button
          type="button"
          class="close-button"
          :aria-label="closeLabel"
          @click="emit('close')"
        >
          ×
        </button>
        <slot />
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { nextTick, onUnmounted, ref, watch } from 'vue'

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

const props = defineProps<{
  open: boolean
  labelledBy: string
  closeLabel: string
  maxWidth?: string
  panelClass?: string
}>()

const emit = defineEmits<{
  close: []
}>()

const panelRef = ref<HTMLElement | null>(null)
let previousActiveElement: HTMLElement | null = null

function getFocusableElements(): HTMLElement[] {
  if (!panelRef.value) {
    return []
  }
  return Array.from(panelRef.value.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR))
}

function handleKeydown(event: KeyboardEvent) {
  if (!props.open) {
    return
  }

  if (event.key === 'Escape') {
    event.preventDefault()
    emit('close')
    return
  }

  if (event.key === 'Tab') {
    const focusables = getFocusableElements()
    if (focusables.length === 0) {
      event.preventDefault()
      panelRef.value?.focus()
      return
    }

    const first = focusables[0]
    const last = focusables[focusables.length - 1]
    const active = document.activeElement

    if (event.shiftKey) {
      if (active === first || !panelRef.value?.contains(active)) {
        event.preventDefault()
        last.focus()
      }
    } else if (active === last || !panelRef.value?.contains(active)) {
      event.preventDefault()
      first.focus()
    }
  }
}

watch(
  () => props.open,
  async (isOpen) => {
    if (isOpen) {
      previousActiveElement =
        document.activeElement instanceof HTMLElement ? document.activeElement : null
      window.addEventListener('keydown', handleKeydown)
      await nextTick()
      const focusables = getFocusableElements()
      if (focusables.length > 0) {
        focusables[0].focus()
      } else {
        panelRef.value?.focus()
      }
    } else {
      window.removeEventListener('keydown', handleKeydown)
      if (previousActiveElement && previousActiveElement.isConnected) {
        previousActiveElement.focus()
      }
      previousActiveElement = null
    }
  },
  { immediate: true }
)

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<style scoped>
.base-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 60;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  background-color: rgba(4, 8, 20, 0.78);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
}

.base-modal-panel {
  position: relative;
  width: 100%;
  max-width: 480px;
  background-color: var(--color-bg-surface);
  border: 1px solid var(--color-border-strong);
  border-radius: 16px;
  padding: 24px;
  color: var(--color-text-secondary);
  box-shadow: 0 20px 50px rgba(2, 6, 23, 0.8), 0 0 28px rgba(0, 229, 255, 0.16);
}

.base-modal-panel:focus {
  outline: none;
}

.close-button {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 32px;
  height: 32px;
  border: 1px solid var(--color-border-strong);
  border-radius: 6px;
  background-color: var(--color-bg-control);
  color: var(--color-text-secondary);
  font-size: 1.25rem;
  line-height: 1;
  cursor: pointer;
}

.close-button:hover {
  color: var(--color-text-primary);
  border-color: var(--color-accent);
}

.close-button:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}
</style>
