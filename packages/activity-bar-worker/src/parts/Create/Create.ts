import type { ActivityBarState } from '../ActivityBarState/ActivityBarState.ts'
import * as ActivityBarStates from '../ActivityBarStates/ActivityBarStates.ts'
import * as UpdateState from '../UpdateState/UpdateState.ts'

// TODO parentUid might ot be needed
export const create = (
  id: number,
  uri: string,
  x: number,
  y: number,
  width: number,
  height: number,
  args: any,
  parentUid: any,
  platform: number = 0,
): any => {
  const state: ActivityBarState = {
    accountEnabled: false,
    activityBarItems: [],
    aiNativeLayout: false,
    currentViewletId: '',
    dragAndDropEnabled: false,
    dragAndDropMimeType: 'application/x-lvce-editor-activity-bar-item',
    draggedItemId: undefined,
    dropIndicator: undefined,
    filteredItems: [],
    focus: 0,
    focused: false,
    focusedIndex: -1,
    height,
    iconSignature: '',
    initial: true,
    itemHeight: 48,
    numberOfVisibleItems: 0,
    platform,
    productName: '',
    scrollBarHeight: 0,
    selectedIndex: -1,
    sideBarLocation: 0,
    sideBarVisible: false,
    uid: id,
    updateProgress: 0,
    updateState: UpdateState.None,
    userLoginProvider: '',
    userLoginState: 'logged out',
    userName: '',
    width,
    x,
    y,
  }
  ActivityBarStates.set(id, state, state)
  return state
}
