export interface Game {
  id: number
  name: string
  category: string
  icon: string
  description: string
  detailUrl: string
}

export interface Category {
  id: string
  label: string
}

export type SectionId =
  | 'games'
  | 'download'
  | 'topup'
  | 'support'
  | 'events'
  | 'announcements'
  | 'guide'
  | 'vip'

export interface NavItem {
  id: SectionId
  label: string
}

export interface SectionContent {
  id: Exclude<SectionId, 'games'>
  title: string
  subtitle: string
  items: Array<{
    title: string
    detail: string
  }>
}
