<template>
  <div
    v-if="open"
    class="modal-backdrop"
    role="dialog"
    aria-modal="true"
    aria-labelledby="auth-modal-title"
    @click.self="$emit('close')"
  >
    <div class="modal-panel">
      <button
        type="button"
        class="close-button"
        aria-label="關閉會員視窗"
        @click="$emit('close')"
      >
        ×
      </button>

      <div class="auth-tabs" role="tablist" aria-label="會員模式">
        <button
          type="button"
          role="tab"
          :aria-selected="mode === 'login'"
          :class="['tab-button', { active: mode === 'login' }]"
          @click="switchMode('login')"
        >
          會員登入
        </button>
        <button
          type="button"
          role="tab"
          :aria-selected="mode === 'register'"
          :class="['tab-button', { active: mode === 'register' }]"
          @click="switchMode('register')"
        >
          註冊帳號
        </button>
      </div>

      <h2 id="auth-modal-title">{{ mode === 'login' ? '登入會員 (Demo)' : '建立 Demo 帳號' }}</h2>
      <p class="demo-note">僅供前端介面展示，不會儲存或傳送任何真實帳號資料。</p>

      <form class="auth-form" @submit.prevent="handleSubmit">
        <label class="field">
          <span>帳號名稱</span>
          <input
            v-model.trim="username"
            type="text"
            autocomplete="username"
            placeholder="請輸入帳號（至少 2 字元）"
          >
        </label>

        <label class="field">
          <span>密碼</span>
          <input
            v-model="password"
            type="password"
            :autocomplete="mode === 'login' ? 'current-password' : 'new-password'"
            placeholder="請輸入密碼（至少 4 字元）"
          >
        </label>

        <label v-if="mode === 'register'" class="field">
          <span>確認密碼</span>
          <input
            v-model="confirmPassword"
            type="password"
            autocomplete="new-password"
            placeholder="請再次輸入密碼"
          >
        </label>

        <p v-if="errorMessage" class="error-message" role="alert">
          {{ errorMessage }}
        </p>

        <button type="submit" class="submit-button">
          {{ mode === 'login' ? '登入' : '完成註冊' }}
        </button>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue'

export type AuthMode = 'login' | 'register'

const props = defineProps<{
  open: boolean
  initialMode: AuthMode
}>()

const emit = defineEmits<{
  close: []
  authenticated: [username: string]
}>()

const mode = ref<AuthMode>(props.initialMode)
const username = ref('')
const password = ref('')
const confirmPassword = ref('')
const errorMessage = ref('')

watch(
  () => [props.open, props.initialMode] as const,
  ([isOpen, nextMode]) => {
    if (isOpen) {
      mode.value = nextMode
      errorMessage.value = ''
      password.value = ''
      confirmPassword.value = ''
    }
  }
)

function switchMode(nextMode: AuthMode) {
  mode.value = nextMode
  errorMessage.value = ''
}

function handleSubmit() {
  if (username.value.length < 2) {
    errorMessage.value = '帳號名稱請至少輸入 2 個字元。'
    return
  }

  if (password.value.length < 4) {
    errorMessage.value = '密碼請至少輸入 4 個字元。'
    return
  }

  if (mode.value === 'register' && password.value !== confirmPassword.value) {
    errorMessage.value = '兩次輸入的密碼不一致。'
    return
  }

  errorMessage.value = ''
  emit('authenticated', username.value)
  username.value = ''
  password.value = ''
  confirmPassword.value = ''
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && props.open) {
    emit('close')
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 60;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  background-color: rgba(0, 0, 0, 0.72);
}

.modal-panel {
  position: relative;
  width: 100%;
  max-width: 400px;
  background-color: #242424;
  border: 1px solid #3a3a3a;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.65);
}

.close-button {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 32px;
  height: 32px;
  border: 1px solid #444;
  border-radius: 6px;
  background-color: #2f2f2f;
  color: #ddd;
  font-size: 1.25rem;
  line-height: 1;
  cursor: pointer;
}

.auth-tabs {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
}

.tab-button {
  padding: 6px 14px;
  border: 1px solid #444;
  border-radius: 6px;
  background-color: #2f2f2f;
  color: #ccc;
  font-size: 0.9rem;
  cursor: pointer;
}

.tab-button.active {
  background-color: #ffd700;
  border-color: #ffd700;
  color: #111;
  font-weight: 600;
}

h2 {
  margin: 0 0 6px;
  font-size: 1.25rem;
  color: #fff;
}

.demo-note {
  margin: 0 0 16px;
  color: #999;
  font-size: 0.84rem;
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 0.9rem;
  color: #ddd;
}

.field input {
  padding: 9px 12px;
  border: 1px solid #444;
  border-radius: 6px;
  background-color: #1a1a1a;
  color: #fff;
  font-size: 0.95rem;
}

.error-message {
  margin: 0;
  color: #ff7b7b;
  font-size: 0.86rem;
}

.submit-button {
  margin-top: 4px;
  padding: 10px 16px;
  border: none;
  border-radius: 6px;
  background-color: #ffd700;
  color: #111;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
}

.submit-button:hover {
  background-color: #ffdf33;
}

.close-button:focus-visible,
.tab-button:focus-visible,
.field input:focus-visible,
.submit-button:focus-visible {
  outline: 2px solid #ffd700;
  outline-offset: 2px;
}
</style>
