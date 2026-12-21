import { expect, test } from '@jest/globals'
import { MenuEntryId, MouseEventType, SideBarLocationType } from '@lvce-editor/constants'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import type { ActivityBarItem } from '../src/parts/ActivityBarItem/ActivityBarItem.ts'
import type { ActivityBarState } from '../src/parts/ActivityBarState/ActivityBarState.ts'
import * as ActivityBarItemFlags from '../src/parts/ActivityBarItemFlags/ActivityBarItemFlags.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import { getFilteredActivityBarItems } from '../src/parts/GetFilteredActivityBarItems/GetFilteredActivityBarItems.ts'
import { handleClick } from '../src/parts/HandleClick/HandleClick.ts'
import { ACCOUNT_MENU_ID } from '../src/parts/HandleClickAccount/HandleClickAccount.ts'

test('handleClick calculates index correctly for first item', async () => {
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
    itemHeight: 48,
    y: 100,
  }

  const result = await handleClick(state, MouseEventType.LeftClick, 0, 100)

  expect(result).toBe(state)
  expect(mockRpc.invocations).toStrictEqual([['ContextMenu.show2', 0, MenuEntryId.Settings, 0, 100, { menuId: MenuEntryId.Settings }]])
})

test('handleClick calculates index correctly for second item', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ContextMenu.show2'() {},
    'Layout.showSideBar'() {},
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
      id: 'Explorer',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Explorer',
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
  ]
  const state: ActivityBarState = {
    ...createDefaultState(),
    activityBarItems: items,
    currentViewletId: '',
    filteredItems: getFilteredActivityBarItems(items, 400, 48),
    itemHeight: 48,
    sideBarVisible: false,
    y: 0,
  }
  // Settings is at the bottom: y + height - itemHeight = 0 + 400 - 48 = 352
  const { height, itemHeight, y } = state
  const settingsY = y + height - itemHeight

  const result = await handleClick(state, MouseEventType.LeftClick, 0, settingsY)

  expect(result).toBe(state)
  expect(mockRpc.invocations).toStrictEqual([['ContextMenu.show2', 0, MenuEntryId.Settings, 0, settingsY, { menuId: MenuEntryId.Settings }]])
})

test('handleClick calculates index correctly for multiple items', async () => {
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
      icon: 'icon1',
      id: 'Explorer',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Explorer',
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
      id: 'Search',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Search',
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
      id: 'Explorer2',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Explorer2',
    },
  ]
  const state: ActivityBarState = {
    ...createDefaultState(),
    activityBarItems: items,
    currentViewletId: '',
    filteredItems: getFilteredActivityBarItems(items, 400, 48),
    itemHeight: 48,
    sideBarVisible: false,
    y: 50,
  }
  // Click on Explorer (index 0) at the top: y + 0 * itemHeight = 50
  const { y } = state
  const explorerY = y

  const result = await handleClick(state, MouseEventType.LeftClick, 0, explorerY)

  expect(result).not.toBe(state)
  expect(result.currentViewletId).toBe('Explorer')
  expect(result.selectedIndex).toBe(0)
  expect(result.sideBarVisible).toBe(true)
  expect(mockRpc.invocations).toStrictEqual([['Layout.toggleSideBarView', 'Explorer']])
})

test('handleClick returns same state when button is not left click', async () => {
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
    itemHeight: 48,
    y: 0,
  }

  const result = await handleClick(state, MouseEventType.Keyboard, 0, 0)

  expect(result).toBe(state)
})

test('handleClick returns same state when index is -1', async () => {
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
    itemHeight: 48,
    y: 100,
  }

  const result = await handleClick(state, MouseEventType.LeftClick, 0, 2000)

  expect(result).toBe(state)
})

test('handleClick handles Explorer viewlet click', async () => {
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
    itemHeight: 48,
    sideBarVisible: false,
    y: 100,
  }

  const result = await handleClick(state, MouseEventType.LeftClick, 0, 100)

  expect(result).not.toBe(state)
  expect(result.currentViewletId).toBe('Explorer')
  expect(result.selectedIndex).toBe(0)
  expect(result.sideBarVisible).toBe(true)
  expect(mockRpc.invocations).toStrictEqual([['Layout.toggleSideBarView', 'Explorer']])
})

test('handleClick handles Additional Views viewlet click', async () => {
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
    itemHeight: 48,
    y: 100,
  }

  const result = await handleClick(state, MouseEventType.LeftClick, 0, 100)

  expect(result).toBe(state)
  expect(mockRpc.invocations).toStrictEqual([
    [
      'ContextMenu.show2',
      0,
      MenuEntryId.ActivityBarAdditionalViews,
      0,
      100,
      { menuId: MenuEntryId.ActivityBarAdditionalViews, openSubMenuToLeft: false, viewletId: 'Additional Views' },
    ],
  ])
})

test('handleClick handles different y and itemHeight values', async () => {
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
    filteredItems: getFilteredActivityBarItems(items, 400, 64),
    itemHeight: 64,
    y: 200,
  }

  const result = await handleClick(state, MouseEventType.LeftClick, 64, 200)

  expect(result).toBe(state)
  expect(mockRpc.invocations).toStrictEqual([['ContextMenu.show2', 0, MenuEntryId.Settings, 64, 200, { menuId: MenuEntryId.Settings }]])
})

test('handleClick handles Account button click', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ContextMenu.show2'() {},
    'Layout.refreshAuthState'() {},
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
      icon: 'Account',
      id: 'Account',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Account',
    },
  ]
  const state: ActivityBarState = {
    ...createDefaultState(),
    activityBarItems: items,
    filteredItems: getFilteredActivityBarItems(items, 400, 48),
    itemHeight: 48,
    y: 100,
  }

  const result = await handleClick(state, MouseEventType.LeftClick, 0, 100)

  expect(result).toBe(state)
  expect(mockRpc.invocations).toStrictEqual([
    ['Layout.refreshAuthState'],
    ['ContextMenu.show2', 0, ACCOUNT_MENU_ID, 0, 100, { menuId: ACCOUNT_MENU_ID, openSubMenuToLeft: false }],
  ])
})

test('handleClick opens the Account menu when refreshing auth state fails', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ContextMenu.show2'() {},
    'Layout.refreshAuthState'() {
      throw new Error('failed to refresh auth state')
    },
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
      icon: 'Account',
      id: 'Account',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Account',
    },
  ]
  const state: ActivityBarState = {
    ...createDefaultState(),
    activityBarItems: items,
    filteredItems: getFilteredActivityBarItems(items, 400, 48),
    itemHeight: 48,
    y: 100,
  }

  const result = await handleClick(state, MouseEventType.LeftClick, 0, 100)

  expect(result).toBe(state)
  expect(mockRpc.invocations).toStrictEqual([
    ['Layout.refreshAuthState'],
    ['ContextMenu.show2', 0, ACCOUNT_MENU_ID, 0, 100, { menuId: ACCOUNT_MENU_ID, openSubMenuToLeft: false }],
  ])
})

test('handleClick opens the Account submenu to the left when the side bar is on the right', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ContextMenu.show2'() {},
    'Layout.refreshAuthState'() {},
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
      icon: 'Account',
      id: 'Account',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Account',
    },
  ]
  const state: ActivityBarState = {
    ...createDefaultState(),
    activityBarItems: items,
    filteredItems: getFilteredActivityBarItems(items, 400, 48),
    itemHeight: 48,
    sideBarLocation: SideBarLocationType.Right,
    y: 100,
  }

  const result = await handleClick(state, MouseEventType.LeftClick, 500, 100)

  expect(result).toBe(state)
  expect(mockRpc.invocations).toStrictEqual([
    ['Layout.refreshAuthState'],
    ['ContextMenu.show2', 0, ACCOUNT_MENU_ID, 500, 100, { menuId: ACCOUNT_MENU_ID, openSubMenuToLeft: true }],
  ])
})

test('handleClick resolves account button from bottom stack when settings is also visible', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ContextMenu.show2'() {},
    'Layout.refreshAuthState'() {},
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
      icon: 'Explorer',
      id: 'Explorer',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Explorer',
    },
    {
      badgeIcon: '',
      badgeText: '',
      customIconClass: '',
      customIconUrl: '',
      enabled: false,
      flags: ActivityBarItemFlags.Enabled,
      hasPopup: false,
      icon: 'Search',
      id: 'Search',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Search',
    },
    {
      badgeIcon: '',
      badgeText: '',
      customIconClass: '',
      customIconUrl: '',
      enabled: false,
      flags: ActivityBarItemFlags.Enabled,
      hasPopup: false,
      icon: 'Account',
      id: 'Account',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Account',
    },
    {
      badgeIcon: '',
      badgeText: '',
      customIconClass: '',
      customIconUrl: '',
      enabled: false,
      flags: ActivityBarItemFlags.Enabled,
      hasPopup: false,
      icon: 'Settings',
      id: 'Settings',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Settings',
    },
  ]
  const state: ActivityBarState = {
    ...createDefaultState(),
    accountEnabled: true,
    activityBarItems: items,
    filteredItems: items,
    itemHeight: 48,
    y: 100,
  }
  const { height, itemHeight, y } = state
  const accountY = y + height - itemHeight * 2

  const result = await handleClick(state, MouseEventType.LeftClick, 12, accountY)

  expect(result).toBe(state)
  expect(mockRpc.invocations).toStrictEqual([
    ['Layout.refreshAuthState'],
    ['ContextMenu.show2', 0, ACCOUNT_MENU_ID, 12, accountY, { menuId: ACCOUNT_MENU_ID, openSubMenuToLeft: false }],
  ])
})

test('handleClick resolves settings from target name when geometry is stale', async () => {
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
      icon: 'Explorer',
      id: 'Explorer',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Explorer',
    },
    {
      badgeIcon: '',
      badgeText: '',
      customIconClass: '',
      customIconUrl: '',
      enabled: false,
      flags: ActivityBarItemFlags.Enabled,
      hasPopup: false,
      icon: 'Search',
      id: 'Search',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Search',
    },
    {
      badgeIcon: '',
      badgeText: '',
      customIconClass: '',
      customIconUrl: '',
      enabled: false,
      flags: ActivityBarItemFlags.Enabled,
      hasPopup: false,
      icon: 'Account',
      id: 'Account',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Account',
    },
    {
      badgeIcon: '',
      badgeText: '',
      customIconClass: '',
      customIconUrl: '',
      enabled: false,
      flags: ActivityBarItemFlags.Enabled,
      hasPopup: false,
      icon: 'Settings',
      id: 'Settings',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Settings',
    },
  ]
  const state: ActivityBarState = {
    ...createDefaultState(),
    accountEnabled: true,
    activityBarItems: items,
    filteredItems: items,
    height: 448,
    itemHeight: 48,
    y: 100,
  }
  const settingsY = 455

  const result = await handleClick(state, MouseEventType.LeftClick, 12, settingsY, 'Settings')

  expect(result).toBe(state)
  expect(mockRpc.invocations).toStrictEqual([['ContextMenu.show2', 0, MenuEntryId.Settings, 12, settingsY, { menuId: MenuEntryId.Settings }]])
})
