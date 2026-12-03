import type { ActivityBarItem } from '../ActivityBarItem/ActivityBarItem.ts'
import type { ActivityBarState } from '../ActivityBarState/ActivityBarState.ts'
import { getActiveViewIds } from '../GetActiveViewIds/GetActiveViewIds.ts'

export const resolveActiveViewIds = (state: ActivityBarState, newItems: readonly ActivityBarItem[]): readonly string[] => {
  const { activityBarItems, selectedIndex } = state
  const activeViewIds = getActiveViewIds(activityBarItems)
  if (selectedIndex === -1 || activeViewIds.length > 0) {
    return activeViewIds
  }
  const selectedItem = activityBarItems[selectedIndex] || newItems[selectedIndex]
  return selectedItem ? [selectedItem.id] : []
}
