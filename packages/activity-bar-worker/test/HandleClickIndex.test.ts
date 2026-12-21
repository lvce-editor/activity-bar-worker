import { expect, test } from '@jest/globals'
import { MenuEntryId, MouseEventType } from '@lvce-editor/constants'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import type { ActivityBarItem } from '../src/parts/ActivityBarItem/ActivityBarItem.ts'
import type { ActivityBarState } from '../src/parts/ActivityBarState/ActivityBarState.ts'
import * as ActivityBarItemFlags from '../src/parts/ActivityBarItemFlags/ActivityBarItemFlags.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import { getFilteredActivityBarItems } from '../src/parts/GetFilteredActivityBarItems/GetFilteredActivityBarItems.ts'
import { handleClickIndex } from '../src/parts/HandleClickIndex/HandleClickIndex.ts'
import { markSelected } from '../src/parts/MarkSelected/MarkSelected.ts'

test('handleClickIndex returns same state for non-left click', async () => {
  const items: readonly ActivityBarItem[] = [
    {
      badgeIcon: '',
      badgeText: '',
      customIconClass: '',
      customIconUrl: '',
      enabled: false,
      flags: ActivityBarItemFlags.Enabled,
      hasPopup: false,
      icon: 'icon',
      id: 'Settings',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Settings',
    },
  ]
  const state: ActivityBarState = {
    ...createDefaultState(),
    activityBarItems: items,
    filteredItems: getFilteredActivityBarItems(items, 400, 48),
  }

  const result = await handleClickIndex(state, MouseEventType.Keyboard, 0, 10, 20)

  expect(result).toBe(state)
})

test('handleClickIndex returns same state when index is -1', async () => {
  const items: readonly ActivityBarItem[] = [
    {
      badgeIcon: '',
      badgeText: '',
      customIconClass: '',
      customIconUrl: '',
      enabled: false,
      flags: ActivityBarItemFlags.Enabled,
      hasPopup: false,
      icon: 'icon',
      id: 'Settings',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Settings',
    },
  ]
  const state: ActivityBarState = {
    ...createDefaultState(),
    activityBarItems: items,
    filteredItems: getFilteredActivityBarItems(items, 400, 48),
  }

  const result = await handleClickIndex(state, MouseEventType.LeftClick, -1, 10, 20)

  expect(result).toBe(state)
})

test('handleClickIndex handles Settings viewlet click', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ContextMenu.show2'() {},
  })
  const items: readonly ActivityBarItem[] = [
    {
      badgeIcon: '',
      badgeText: '',
      customIconClass: '',
      customIconUrl: '',
      enabled: false,
      flags: ActivityBarItemFlags.Enabled,
      hasPopup: false,
      icon: 'icon',
      id: 'Settings',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Settings',
    },
  ]
  const state: ActivityBarState = {
    ...createDefaultState(),
    activityBarItems: items,
    filteredItems: getFilteredActivityBarItems(items, 400, 48),
  }

  const result = await handleClickIndex(state, MouseEventType.LeftClick, 0, 10, 20)

  expect(result).toBe(state)
  expect(mockRpc.invocations).toStrictEqual([['ContextMenu.show2', 0, MenuEntryId.Settings, 10, 20, { menuId: MenuEntryId.Settings }]])
})

test('handleClickIndex clears activity bar focus for a valid left click', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ContextMenu.show2'() {},
  })
  const items: readonly ActivityBarItem[] = [
    {
      badgeIcon: '',
      badgeText: '',
      customIconClass: '',
      customIconUrl: '',
      enabled: false,
      flags: ActivityBarItemFlags.Enabled,
      hasPopup: false,
      icon: 'icon',
      id: 'Settings',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Settings',
    },
  ]
  const state: ActivityBarState = {
    ...createDefaultState(),
    activityBarItems: items,
    filteredItems: getFilteredActivityBarItems(items, 400, 48),
    focused: true,
  }

  const result = await handleClickIndex(state, MouseEventType.LeftClick, 0, 10, 20)

  expect(result.focused).toBe(false)
  expect(mockRpc.invocations).toStrictEqual([['ContextMenu.show2', 0, MenuEntryId.Settings, 10, 20, { menuId: MenuEntryId.Settings }]])
})

test('handleClickIndex handles Additional Views viewlet click', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ContextMenu.show2'() {},
  })
  const items: readonly ActivityBarItem[] = [
    {
      badgeIcon: '',
      badgeText: '',
      customIconClass: '',
      customIconUrl: '',
      enabled: false,
      flags: ActivityBarItemFlags.Enabled,
      hasPopup: false,
      icon: 'icon',
      id: 'Additional Views',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Additional Views',
    },
  ]
  const state: ActivityBarState = {
    ...createDefaultState(),
    activityBarItems: items,
    filteredItems: getFilteredActivityBarItems(items, 400, 48),
  }

  const result = await handleClickIndex(state, MouseEventType.LeftClick, 0, 100, 200)

  expect(result).toBe(state)
  expect(mockRpc.invocations).toStrictEqual([
    [
      'ContextMenu.show2',
      0,
      MenuEntryId.ActivityBarAdditionalViews,
      100,
      200,
      { menuId: MenuEntryId.ActivityBarAdditionalViews, openSubMenuToLeft: false, viewletId: 'Additional Views' },
    ],
  ])
})

test('handleClickIndex handles other viewlet click when sidebar is hidden', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Layout.toggleSideBarView'() {},
  })
  const items: readonly ActivityBarItem[] = [
    {
      badgeIcon: '',
      badgeText: '',
      customIconClass: '',
      customIconUrl: '',
      enabled: false,
      flags: ActivityBarItemFlags.Enabled,
      hasPopup: false,
      icon: 'icon',
      id: 'Explorer',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Explorer',
    },
  ]
  const state: ActivityBarState = {
    ...createDefaultState(),
    activityBarItems: items,
    currentViewletId: '',
    filteredItems: getFilteredActivityBarItems(items, 400, 48),
    sideBarVisible: false,
  }

  const result = await handleClickIndex(state, MouseEventType.LeftClick, 0, 50, 75)

  expect(result).not.toBe(state)
  expect(result.currentViewletId).toBe('Explorer')
  expect(result.selectedIndex).toBe(0)
  expect(result.sideBarVisible).toBe(true)
  expect(mockRpc.invocations).toStrictEqual([['Layout.toggleSideBarView', 'Explorer']])
})

test('handleClickIndex handles other viewlet click when sidebar is visible and different viewlet selected', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Layout.toggleSideBarView'() {},
  })
  const items: readonly ActivityBarItem[] = [
    {
      badgeIcon: '',
      badgeText: '',
      customIconClass: '',
      customIconUrl: '',
      enabled: false,
      flags: ActivityBarItemFlags.Enabled,
      hasPopup: false,
      icon: 'icon',
      id: 'Explorer',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Explorer',
    },
  ]
  const state: ActivityBarState = {
    ...createDefaultState(),
    activityBarItems: items,
    currentViewletId: 'Search',
    filteredItems: getFilteredActivityBarItems(items, 400, 48),
    sideBarVisible: true,
  }

  const result = await handleClickIndex(state, MouseEventType.LeftClick, 0, 30, 40)
  const expectedActivityBarItems = markSelected(items, 0)
  const expectedFilteredItems = getFilteredActivityBarItems(expectedActivityBarItems, 400, 48)

  expect(result).toStrictEqual({
    ...state,
    activityBarItems: expectedActivityBarItems,
    currentViewletId: 'Explorer',
    filteredItems: expectedFilteredItems,
    selectedIndex: 0,
    sideBarVisible: true,
  })
  expect(mockRpc.invocations).toStrictEqual([['Layout.toggleSideBarView', 'Explorer']])
})

test('handleClickIndex handles other viewlet click when same viewlet is already selected', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Layout.toggleSideBarView'() {},
  })
  const items: readonly ActivityBarItem[] = [
    {
      badgeIcon: '',
      badgeText: '',
      customIconClass: '',
      customIconUrl: '',
      enabled: false,
      flags: ActivityBarItemFlags.Enabled,
      hasPopup: false,
      icon: 'icon',
      id: 'Explorer',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Explorer',
    },
  ]
  const state: ActivityBarState = {
    ...createDefaultState(),
    activityBarItems: items,
    currentViewletId: 'Explorer',
    filteredItems: getFilteredActivityBarItems(items, 400, 48),
    sideBarVisible: true,
  }

  const result = await handleClickIndex(state, MouseEventType.LeftClick, 0, 100, 200)
  const expectedActivityBarItems = markSelected(items, -1)
  const expectedFilteredItems = getFilteredActivityBarItems(expectedActivityBarItems, 400, 48)

  expect(result).toStrictEqual({
    ...state,
    activityBarItems: expectedActivityBarItems,
    currentViewletId: 'Explorer',
    filteredItems: expectedFilteredItems,
    selectedIndex: -1,
    sideBarVisible: false,
  })
  expect(mockRpc.invocations).toStrictEqual([['Layout.toggleSideBarView', 'Explorer']])
})

test('handleClickIndex handles different indices in items array', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ContextMenu.show2'() {},
  })
  const items: readonly ActivityBarItem[] = [
    {
      badgeIcon: '',
      badgeText: '',
      customIconClass: '',
      customIconUrl: '',
      enabled: false,
      flags: ActivityBarItemFlags.Enabled,
      hasPopup: false,
      icon: 'icon1',
      id: 'Other',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Other',
    },
    {
      badgeIcon: '',
      badgeText: '',
      customIconClass: '',
      customIconUrl: '',
      enabled: false,
      flags: ActivityBarItemFlags.Enabled,
      hasPopup: false,
      icon: 'icon2',
      id: 'Settings',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Settings',
    },
    {
      badgeIcon: '',
      badgeText: '',
      customIconClass: '',
      customIconUrl: '',
      enabled: false,
      flags: ActivityBarItemFlags.Enabled,
      hasPopup: false,
      icon: 'icon3',
      id: 'Additional Views',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Additional Views',
    },
  ]
  const state: ActivityBarState = {
    ...createDefaultState(),
    activityBarItems: items,
    filteredItems: getFilteredActivityBarItems(items, 400, 48),
  }

  const result = await handleClickIndex(state, MouseEventType.LeftClick, 1, 15, 25)

  expect(result).toBe(state)
  expect(mockRpc.invocations).toStrictEqual([['ContextMenu.show2', 0, MenuEntryId.Settings, 15, 25, { menuId: MenuEntryId.Settings }]])
})
