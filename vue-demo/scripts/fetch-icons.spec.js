import { describe, expect, it } from 'vitest'
import { buildMarkdownTable, getIconExtension, parseCliArgs } from './fetch-icons.js'

describe('fetch-icons script helpers', () => {
  it('parses CLI flags, extracts icon extension, and formats markdown table', () => {
    const parsed = parseCliArgs([
      '--download',
      'public/icons',
      '--use-local',
      '--markdown',
      'out.md',
      '--offline',
    ])
    expect(parsed.download).toBe(true)
    expect(parsed.useLocal).toBe(true)
    expect(parsed.markdown).toBe(true)
    expect(parsed.offline).toBe(true)

    expect(getIconExtension('https://cdn.example.com/icon.webp?v=2')).toBe('.webp')
    expect(getIconExtension('invalid-url')).toBe('.png')

    const md = buildMarkdownTable([
      {
        id: 1,
        name: '範馬刃牙',
        category: 'global',
        sourceUrl: 'https://example.com/1.png',
        localPath: '/icons/game-1.png',
      },
    ])
    expect(md).toContain('| 1 | 範馬刃牙 | global | [連結](https://example.com/1.png) | `/icons/game-1.png` |')
  })
})
