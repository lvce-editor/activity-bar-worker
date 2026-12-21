import { expect, test } from '@jest/globals'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import type { ActivityBarState } from '../src/parts/ActivityBarState/ActivityBarState.ts'
import * as ActivityBarItemFlags from '../src/parts/ActivityBarItemFlags/ActivityBarItemFlags.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import { handleClickOther } from '../src/parts/HandleClickOther/HandleClickOther.ts'
import { loadContent } from '../src/parts/LoadContent/LoadContent.ts'

test('loadContent returns state with activityBarItems', async () => {
  const state: ActivityBarState = createDefaultState()

  const result: ActivityBarState = await loadContent(state)

  expect(result).not.toBe(state)
  expect(result.activityBarItems).toBeDefined()
  expect(Array.isArray(result.activityBarItems)).toBe(true)
  expect(result.activityBarItems.length).toBeGreaterThan(0)
})

test('loadContent preserves other state properties', async () => {
  const state: ActivityBarState = {
    ...createDefaultState(),
    currentViewletId: 'test',
    uid: 123,
    width: 100,
  }

  const result: ActivityBarState = await loadContent(state)

  expect(result.uid).toBe(123)
  expect(result.width).toBe(100)
  expect(result.currentViewletId).toBe('Explorer')
  expect(result.selectedIndex).toBe(0)
})

test('loadContent adds activityBarItems to state', async () => {
  const state: ActivityBarState = createDefaultState()

  const result: ActivityBarState = await loadContent(state)

  expect(result.activityBarItems.length).toBe(7)
  expect(result.activityBarItems[0].id).toBeDefined()
  expect(result.activityBarItems[0].title).toBeDefined()
  expect(result.activityBarItems[0].icon).toBeDefined()
})

test('loadContent marks explorer item as selected', async () => {
  const state: ActivityBarState = createDefaultState()

  const result: ActivityBarState = await loadContent(state)

  const explorerItem = result.activityBarItems[0]
  expect(explorerItem.flags & ActivityBarItemFlags.Selected).toBeTruthy()
})

test('loadContent returns new state object', async () => {
  const state: ActivityBarState = createDefaultState()

  const result: ActivityBarState = await loadContent(state)

  expect(result).not.toBe(state)
})

test('loadContent marks only explorer item as selected', async () => {
  const state: ActivityBarState = createDefaultState()

  const result: ActivityBarState = await loadContent(state)

  expect(result.activityBarItems[0].flags & ActivityBarItemFlags.Selected).toBeTruthy()
  expect(result.activityBarItems[1].flags & ActivityBarItemFlags.Selected).toBeFalsy()
  expect(result.activityBarItems[2].flags & ActivityBarItemFlags.Selected).toBeFalsy()
  expect(result.activityBarItems[3].flags & ActivityBarItemFlags.Selected).toBeFalsy()
  expect(result.activityBarItems[4].flags & ActivityBarItemFlags.Selected).toBeFalsy()
  expect(result.activityBarItems[5].flags & ActivityBarItemFlags.Selected).toBeFalsy()
  expect(result.activityBarItems[6].flags & ActivityBarItemFlags.Selected).toBeFalsy()
})

test('loadContent hides the account button by default', async () => {
  const state: ActivityBarState = createDefaultState()

  const result: ActivityBarState = await loadContent(state)

  expect(result.accountEnabled).toBe(false)
  expect(result.activityBarItems.some((item) => item.id === 'Account')).toBe(false)
})

test('loadContent includes account button when accountEnabled is true', async () => {
  const state: ActivityBarState = { ...createDefaultState(), accountEnabled: true }

  const result: ActivityBarState = await loadContent(state)

  expect(result.activityBarItems.length).toBe(8)
  const accountItem = result.activityBarItems.find((item) => item.id === 'Account')
  expect(accountItem).toBeDefined()
  expect(accountItem?.icon).toBe('Account')
})

test('loadContent gets accountEnabled from preferences without requesting user info', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Preferences.get'() {
      return true
    },
  })
  const state: ActivityBarState = createDefaultState()

  const result: ActivityBarState = await loadContent(state)

  expect(mockRpc.invocations).toContainEqual(['Preferences.get', 'activityBar.accountEnabled'])
  expect(mockRpc.invocations).not.toContainEqual(['Layout.getUserInfo'])
  expect(result.accountEnabled).toBe(true)
  const accountItem = result.activityBarItems.find((item) => item.id === 'Account')
  expect(accountItem).toBeDefined()
})

test('loadContent preserves user info until it is refreshed on account click', async () => {
  using mockRpc = RendererWorker.registerMockRpc({})
  const state: ActivityBarState = {
    ...createDefaultState(),
    userLoginProvider: 'GitHub',
    userLoginState: 'logged in',
    userName: 'test-user',
  }

  const result: ActivityBarState = await loadContent(state)

  expect(mockRpc.invocations).not.toContainEqual(['Layout.getUserInfo'])
  expect(result.userLoginProvider).toBe('GitHub')
  expect(result.userLoginState).toBe('logged in')
  expect(result.userName).toBe('test-user')
})

test('loadContent does not include account button when accountEnabled is false', async () => {
  const state: ActivityBarState = { ...createDefaultState(), accountEnabled: false }

  const result: ActivityBarState = await loadContent(state)

  expect(result.activityBarItems.length).toBe(7)
  const accountItem = result.activityBarItems.find((item) => item.id === 'Account')
  expect(accountItem).toBeUndefined()
})

test('loadContent does not mark any item as selected when side bar is hidden', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Layout.getSideBarVisible'() {
      return false
    },
  })
  const state: ActivityBarState = createDefaultState()

  const result: ActivityBarState = await loadContent(state)

  expect(mockRpc.invocations).toStrictEqual(expect.arrayContaining([['Layout.getSideBarVisible']]))
  expect(result.selectedIndex).toBe(-1)
  for (const item of result.activityBarItems) {
    expect(item.flags & ActivityBarItemFlags.Selected).toBeFalsy()
  }
})

test('loadContent stores badge counts on activity bar items and preserves them when selecting an item', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Layout.getBadgeCounts'() {
      return {
        'Source Control': 9,
      }
    },
    'Layout.toggleSideBarView'() {},
  })
  const state: ActivityBarState = createDefaultState()

  const loadedState = await loadContent(state)
  const result = await handleClickOther(loadedState, 'Source Control')

  const sourceControlItem = result.activityBarItems.find((item) => item.id === 'Source Control')
  const filteredSourceControlItem = result.filteredItems.find((item) => item.id === 'Source Control')
  expect(sourceControlItem?.badgeText).toBe('9')
  expect(sourceControlItem).toBeDefined()
  expect(sourceControlItem!.flags & ActivityBarItemFlags.Selected).toBeTruthy()
  expect(filteredSourceControlItem?.badgeText).toBe('9')
  expect(mockRpc.invocations).toStrictEqual(expect.arrayContaining([['Layout.getBadgeCounts'], ['Layout.toggleSideBarView', 'Source Control']]))
})
