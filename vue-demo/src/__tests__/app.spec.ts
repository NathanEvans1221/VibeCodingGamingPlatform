import { createApp, h, nextTick, ref, type Component } from 'vue'
import { afterEach, describe, expect, it } from 'vitest'
import App from '../App.vue'
import GameCard from '../components/GameCard.vue'
import type { Game } from '../types'

let activeUnmount: (() => void) | null = null

function mountComponent(component: Component, props?: Record<string, unknown>) {
  const container = document.createElement('div')
  document.body.appendChild(container)
  const app = createApp({
    render: () => h(component, props),
  })
  app.mount(container)
  activeUnmount = () => {
    app.unmount()
    container.remove()
  }
  return container
}

afterEach(() => {
  activeUnmount?.()
  activeUnmount = null
  window.location.hash = ''
})

describe('VibeCodingGamingPlatform App', () => {
  it('filters games by category and supports incremental load', async () => {
    const root = mountComponent(App)
    expect(root.querySelectorAll('.game-card')).toHaveLength(8)
    expect(root.textContent).toContain('已顯示 8 / 20 款遊戲')

    const loadMoreBtn = root.querySelector<HTMLButtonElement>('.load-more-button')
    expect(loadMoreBtn).not.toBeNull()
    loadMoreBtn!.click()
    await nextTick()
    expect(root.querySelectorAll('.game-card')).toHaveLength(16)

    const chessTab = Array.from(root.querySelectorAll<HTMLButtonElement>('.category-tabs button')).find(
      (btn) => btn.textContent?.includes('棋牌')
    )
    expect(chessTab).not.toBeUndefined()
    expect(chessTab!.querySelector('.tab-count')?.textContent?.trim()).toBe('1')
    chessTab!.click()
    await nextTick()
    expect(root.querySelectorAll('.game-card')).toHaveLength(1)
    expect(root.textContent).toContain('摜蛋')
  })

  it('filters games by search query, shows empty state, and resets filters', async () => {
    const root = mountComponent(App)
    const input = root.querySelector<HTMLInputElement>('.search-input')!
    input.value = '範馬刃牙'
    input.dispatchEvent(new Event('input'))
    await nextTick()
    expect(root.querySelectorAll('.game-card')).toHaveLength(1)

    input.value = '不存在的遊戲名稱'
    input.dispatchEvent(new Event('input'))
    await nextTick()
    expect(root.querySelectorAll('.game-card')).toHaveLength(0)
    expect(root.textContent).toContain('沒有找到相關遊戲')

    const resetBtn = root.querySelector<HTMLButtonElement>('.reset-filter-button')
    expect(resetBtn).not.toBeNull()
    resetBtn!.click()
    await nextTick()
    expect(root.querySelectorAll('.game-card')).toHaveLength(8)
    expect(input.value).toBe('')
  })

  it('toggles mobile side menu and switches navigation sections', async () => {
    const root = mountComponent(App)
    const toggleBtn = root.querySelector<HTMLButtonElement>('.menu-toggle')!
    expect(toggleBtn.getAttribute('aria-expanded')).toBe('false')

    toggleBtn.click()
    await nextTick()
    expect(toggleBtn.getAttribute('aria-expanded')).toBe('true')
    expect(root.querySelector('#side-menu')?.classList.contains('is-open')).toBe(true)

    const eventsBtn = Array.from(root.querySelectorAll<HTMLButtonElement>('.side-button')).find(
      (btn) => btn.textContent?.trim() === '最新活動'
    )!
    eventsBtn.click()
    await nextTick()

    expect(root.querySelector('.section-view')?.textContent).toContain('最新活動')
    expect(root.querySelector('#side-menu')?.classList.contains('is-open')).toBe(false)
    expect(window.location.hash).toBe('#events')
  })

  it('opens game detail modal, auth modal, and footer info modal', async () => {
    const root = mountComponent(App)

    const enterBtn = root.querySelector<HTMLButtonElement>('.enter-button')!
    enterBtn.focus()
    enterBtn.click()
    await nextTick()
    await nextTick()
    const dialog = document.body.querySelector('[role="dialog"]')
    expect(dialog?.textContent).toContain('立即試玩 (Demo)')
    expect(dialog?.contains(document.activeElement)).toBe(true)

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    await nextTick()
    expect(document.body.querySelector('[role="dialog"]')).toBeNull()
    expect(document.activeElement).toBe(enterBtn)

    const loginBtn = Array.from(root.querySelectorAll<HTMLButtonElement>('.auth-button')).find(
      (btn) => btn.textContent?.trim() === '登入'
    )!
    loginBtn.click()
    await nextTick()
    const [userInput, passInput] = Array.from(
      document.body.querySelectorAll<HTMLInputElement>('.auth-form input')
    )
    userInput.value = 'tester'
    userInput.dispatchEvent(new Event('input'))
    passInput.value = '1234'
    passInput.dispatchEvent(new Event('input'))
    document.body.querySelector<HTMLFormElement>('.auth-form')!.dispatchEvent(new Event('submit', { cancelable: true }))
    await nextTick()
    expect(root.querySelector('.user-badge')?.textContent).toBe('tester')

    const termsBtn = Array.from(root.querySelectorAll<HTMLButtonElement>('.footer-link-button')).find(
      (btn) => btn.textContent?.trim() === '服務條款'
    )!
    termsBtn.click()
    await nextTick()
    expect(document.body.querySelector('.footer-modal-panel')?.textContent).toContain('服務條款')
  })

  it('closes mobile side menu on Escape key', async () => {
    const root = mountComponent(App)
    const toggleBtn = root.querySelector<HTMLButtonElement>('.menu-toggle')!
    toggleBtn.click()
    await nextTick()
    expect(root.querySelector('#side-menu')?.classList.contains('is-open')).toBe(true)

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    await nextTick()
    expect(root.querySelector('#side-menu')?.classList.contains('is-open')).toBe(false)
  })
})

describe('GameCard fallback behavior', () => {
  it('switches to fallback icon on image error and resets when icon prop changes', async () => {
    const game = ref<Game>({
      id: 99,
      name: '測試遊戲',
      category: 'classic',
      icon: 'https://example.com/broken.png',
      description: '測試描述',
      detailUrl: 'https://example.com',
    })

    const container = document.createElement('div')
    document.body.appendChild(container)
    const app = createApp({
      render: () => h(GameCard, { game: game.value }),
    })
    app.mount(container)
    activeUnmount = () => {
      app.unmount()
      container.remove()
    }

    const img = container.querySelector<HTMLImageElement>('img')!
    expect(img.getAttribute('src')).toBe('https://example.com/broken.png')

    img.dispatchEvent(new Event('error'))
    await nextTick()
    expect(img.getAttribute('src')).toBe('/placeholder.svg')

    game.value = { ...game.value, icon: 'https://example.com/fixed.png' }
    await nextTick()
    expect(img.getAttribute('src')).toBe('https://example.com/fixed.png')
  })
})
