import type { Category } from '../types'

export const CATEGORIES: Category[] = [
  { id: 'all', label: '全部' },
  { id: 'global', label: '國際區' },
  { id: 'classic', label: 'SLOT' },
  { id: 'chess', label: '棋牌' },
  { id: 'fish', label: '捕魚' },
  { id: 'special', label: '特殊' },
  { id: 'jackpot', label: '彩金' },
]

const categoryLabelMap = new Map(CATEGORIES.map((category) => [category.id, category.label]))

export function getCategoryLabel(categoryId: string): string {
  return categoryLabelMap.get(categoryId) ?? categoryId
}
