export type CategoryKey = 'navbar' | 'hero' | 'gallery'
export type OptionKey = 'A' | 'B'

export type Selection = Partial<Record<CategoryKey, OptionKey>>

export interface ComparisonOption {
  id: OptionKey
  title: string
  preview: string
  description: string
}

export interface ComparisonSectionData {
  id: CategoryKey
  number: string
  eyebrow: string
  title: string
  prompt: string
  options: ComparisonOption[]
}
