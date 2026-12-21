import { expect, test } from '@jest/globals'
import { ExtensionManagementWorker, RendererWorker } from '@lvce-editor/rpc-registry'
import type { ActivityBarState } from '../src/parts/ActivityBarState/ActivityBarState.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import { handleSettingsChanged } from '../src/parts/HandleSettingsChanged/HandleSettingsChanged.ts'

test('handleSettingsChanged updates activityBarItems and sidebar location', async () => {
  RendererWorker.registerMockRpc({
    'Layout.getBadgeCounts'() {
      return {
        Explorer: 5,
        Search: 0,
        'Source Control': 12,
      }
    },
    'SideBar.getSideBarPosition'() {
      return 1
    },
  })

  const state: ActivityBarState = {
    ...createDefaultState(),
    height: 300,
    itemHeight: 50,
    selectedIndex: 1,
  }

  const result: ActivityBarState = await handleSettingsChanged(state)

  expect(result.activityBarItems.length).toBe(7)
  expect(result.sideBarLocation).toBe(1)
  expect(result).not.toBe(state)
})

test('handleSettingsChanged preserves selected index', async () => {
  RendererWorker.registerMockRpc({
    'Layout.getBadgeCounts'() {
      return {
        Explorer: 0,
        Search: 0,
      }
    },
    'SideBar.getSideBarPosition'() {
      return 0
    },
  })

  const state: ActivityBarState = {
    ...createDefaultState(),
    height: 300,
    itemHeight: 50,
    selectedIndex: 1,
  }

  const result: ActivityBarState = await handleSettingsChanged(state)

  expect(result.activityBarItems[1].flags & 1).toBe(1)
})

test('handleSettingsChanged updates filteredItems with badge counts', async () => {
  RendererWorker.registerMockRpc({
    'Layout.getBadgeCounts'() {
      return {
        Explorer: 7,
        Search: 3,
      }
    },
    'SideBar.getSideBarPosition'() {
      return 0
    },
  })

  const state: ActivityBarState = {
    ...createDefaultState(),
    height: 300,
    itemHeight: 50,
    selectedIndex: 0,
  }

  const result: ActivityBarState = await handleSettingsChanged(state)

  expect(result.filteredItems[0].badgeText).toBe('7')
  expect(result.filteredItems[1].badgeText).toBe('3')
})

test('handleSettingsChanged preserves other state properties', async () => {
  RendererWorker.registerMockRpc({
    'Layout.getBadgeCounts'() {
      return {
        item1: 0,
      }
    },
    'SideBar.getSideBarPosition'() {
      return 0
    },
    'ViewletRegistry.getActivityBarItems'() {
      return [
        {
          badgeIcon: '',
          badgeText: '',
          customIconClass: '',
          customIconUrl: '',
          enabled: false,
          flags: 0,
          hasPopup: false,
          icon: 'icon1',
          id: 'item1',
          keyShortcuts: '',
          preferredLocation: 0,
          title: 'Item 1',
        },
      ]
    },
  })

  const state: ActivityBarState = {
    ...createDefaultState(),
    accountEnabled: true,
    focus: 1,
    focused: true,
    focusedIndex: 2,
    height: 300,
    itemHeight: 50,
    selectedIndex: 0,
    width: 400,
  }

  const result: ActivityBarState = await handleSettingsChanged(state)

  expect(result.focus).toBe(1)
  expect(result.focused).toBe(true)
  expect(result.focusedIndex).toBe(2)
  expect(result.width).toBe(400)
  expect(result.accountEnabled).toBe(true)
})

test('handleSettingsChanged gets accountEnabled from preferences', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Layout.getBadgeCounts'() {
      return {
        Explorer: 0,
      }
    },
    'Layout.getSideBarPosition'() {
      return 0
    },
    'Preferences.get'() {
      return true
    },
  })

  const state: ActivityBarState = createDefaultState()

  const result: ActivityBarState = await handleSettingsChanged(state)

  expect(mockRpc.invocations).toStrictEqual(
    expect.arrayContaining([['Layout.getBadgeCounts'], ['Layout.getSideBarPosition'], ['Preferences.get', 'activityBar.accountEnabled']]),
  )
  expect(result.accountEnabled).toBe(true)
  expect(result.activityBarItems.some((item) => item.id === 'Account')).toBe(true)
})

test('handleSettingsChanged includes contributed views from extension management worker', async () => {
  using rendererMockRpc = RendererWorker.registerMockRpc({
    'Layout.getBadgeCounts'() {
      return {}
    },
    'Layout.getSideBarPosition'() {
      return 0
    },
  })
  using extensionManagementMockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.getViews'() {
      return [
        {
          icon: 'symbol-beaker',
          id: 'sample.views.testing',
          title: 'Testing',
        },
      ]
    },
  })

  const state: ActivityBarState = createDefaultState()
  const result: ActivityBarState = await handleSettingsChanged(state)

  expect(rendererMockRpc.invocations).toStrictEqual(expect.arrayContaining([['Layout.getBadgeCounts'], ['Layout.getSideBarPosition']]))
  expect(extensionManagementMockRpc.invocations).toStrictEqual([['Extensions.getViews', '', 0]])
  expect(result.activityBarItems.some((item) => item.id === 'sample.views.testing' && item.title === 'Testing')).toBe(true)
})
