import type { ActivityBarState } from '../ActivityBarState/ActivityBarState.ts'
import { getAccountEnabled } from '../GetAccountEnabled/GetAccountEnabled.ts'
import { getActivityBarItems } from '../GetActivityBarItems/GetActivityBarItems.ts'
import { getContributedViews } from '../GetContributedViews/GetContributedViews.ts'
import { getCustomIconSignature } from '../GetCustomIconSignature/GetCustomIconSignature.ts'
import { getDragAndDropEnabled } from '../GetDragAndDropEnabled/GetDragAndDropEnabled.ts'
import { getFilteredActivityBarItems } from '../GetFilteredActivityBarItems/GetFilteredActivityBarItems.ts'
import { getSideBarPosition } from '../GetSideBarPosition/GetSideBarPosition.ts'
import { markActiveViews } from '../MarkActiveViews/MarkActiveViews.ts'
import { resolveActiveViewIds } from '../ResolveActiveViewIds/ResolveActiveViewIds.ts'
import { updateItemsWithBadgeCount } from '../UpdateItemsWithBadgeCount/UpdateItemsWithBadgeCount.ts'

export const handleSettingsChanged = async (state: ActivityBarState): Promise<ActivityBarState> => {
  const { accountEnabled: currentAccountEnabled, aiNativeLayout, dragAndDropEnabled: currentDragAndDropEnabled, height, itemHeight, platform } = state
  const [accountEnabled, dragAndDropEnabled, contributedViews, sidebarLocation] = await Promise.all([
    getAccountEnabled(currentAccountEnabled),
    getDragAndDropEnabled(currentDragAndDropEnabled),
    getContributedViews(platform),
    getSideBarPosition(),
  ])
  const newState = {
    // eslint-disable-next-line virtual-dom/no-stale-state-after-await -- runs via wrapCommand (or from HandleClickIndex); moving to wrapAsyncCommand getState/updateState is a broader refactor
    ...state,
    accountEnabled,
    dragAndDropEnabled,
  }
  const items = getActivityBarItems(newState, contributedViews)
  const activeViewIds = resolveActiveViewIds(state, items)
  const itemsWithSelected = markActiveViews(items, activeViewIds)
  const activityBarItems = await updateItemsWithBadgeCount(itemsWithSelected)
  const filteredItems = getFilteredActivityBarItems(activityBarItems, height, itemHeight, aiNativeLayout)
  return {
    ...newState,
    activityBarItems,
    filteredItems,
    iconSignature: getCustomIconSignature(filteredItems),
    sideBarLocation: sidebarLocation,
  }
}
