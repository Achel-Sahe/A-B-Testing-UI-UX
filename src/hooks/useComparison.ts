import { useMemo, useState } from 'react'
import type { CategoryKey, OptionKey, Selection } from '../types/comparison'

export function useComparison() {
  const [selections, setSelections] = useState<Selection>({})

  const selectOption = (category: CategoryKey, option: OptionKey) => {
    setSelections((current) => ({ ...current, [category]: option }))
  }

  const selectedCount = useMemo(
    () => Object.values(selections).filter((value) => value !== undefined).length,
    [selections],
  )

  return {
    selections,
    selectedCount,
    isComplete: selectedCount === 3,
    selectOption,
  }
}
