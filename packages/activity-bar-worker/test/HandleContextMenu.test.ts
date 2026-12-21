import { beforeEach, expect, test } from '@jest/globals'
import { MenuEntryId } from '@lvce-editor/constants'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import type { ActivityBarState } from '../src/parts/ActivityBarState/ActivityBarState.ts'
import * as ActivityBarStates from '../src/parts/ActivityBarStates/ActivityBarStates.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import { handleContextMenu } from '../src/parts/HandleContextMenu/HandleContextMenu.ts'

beforeEach(() => {
  ActivityBarStates.clear()
})

const runHandleContextMenu = async (state: ActivityBarState, eventX: number, eventY: number, targetName = ''): Promise<ActivityBarState> => {
  const { uid } = state
  ActivityBarStates.set(uid, state, state)
  const command = ActivityBarStates.wrapAsyncCommand(handleContextMenu)
  await command(uid, 2, eventX, eventY, targetName)
  return ActivityBarStates.get(uid).newState
}

test('handleContextMenu calls ContextMenu.show with correct parameters', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ContextMenu.show2'() {},
    'Layout.getSideBarPosition'() {
      return 1
    },
  })
  const state: ActivityBarState = createDefaultState()

  await runHandleContextMenu(state, 100, 200)

  expect(mockRpc.invocations).toStrictEqual([
    ['Layout.getSideBarPosition'],
    ['ContextMenu.show2', 0, MenuEntryId.ActivityBar, 100, 200, { menuId: MenuEntryId.ActivityBar, targetViewletId: '' }],
  ])
})

test('handleContextMenu passes the clicked activity item to the menu', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ContextMenu.show2'() {},
    'Layout.getSideBarPosition'() {
      return 1
    },
  })
  const state: ActivityBarState = createDefaultState()

  await runHandleContextMenu(state, 100, 200, 'Explorer')

  expect(mockRpc.invocations.at(-1)).toStrictEqual([
    'ContextMenu.show2',
    0,
    MenuEntryId.ActivityBar,
    100,
    200,
    { menuId: MenuEntryId.ActivityBar, targetViewletId: 'Explorer' },
  ])
})

test('handleContextMenu updates the side bar location before showing the menu', async () => {
  const state: ActivityBarState = createDefaultState()
  const { uid } = state
  using mockRpc = RendererWorker.registerMockRpc({
    'ContextMenu.show2'() {
      expect(ActivityBarStates.get(uid).newState.sideBarLocation).toBe(2)
    },
    'Layout.getSideBarPosition'() {
      return 2
    },
  })

  const result = await runHandleContextMenu(state, 100, 200)

  expect(result).toStrictEqual({
    ...state,
    sideBarLocation: 2,
  })
  expect(mockRpc.invocations).toStrictEqual([
    ['Layout.getSideBarPosition'],
    ['ContextMenu.show2', 0, MenuEntryId.ActivityBar, 100, 200, { menuId: MenuEntryId.ActivityBar, targetViewletId: '' }],
  ])
})

test('handleContextMenu calls ContextMenu.show with right button', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ContextMenu.show2'() {},
    'Layout.getSideBarPosition'() {
      return 1
    },
  })
  const state: ActivityBarState = createDefaultState()

  await runHandleContextMenu(state, 50, 75)

  expect(mockRpc.invocations).toStrictEqual([
    ['Layout.getSideBarPosition'],
    ['ContextMenu.show2', 0, MenuEntryId.ActivityBar, 50, 75, { menuId: MenuEntryId.ActivityBar, targetViewletId: '' }],
  ])
})

test('handleContextMenu handles different coordinates', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'ContextMenu.show2'() {},
    'Layout.getSideBarPosition'() {
      return 1
    },
  })
  const state: ActivityBarState = createDefaultState()

  await runHandleContextMenu(state, 0, 0)
  await runHandleContextMenu(state, 500, 1000)

  expect(mockRpc.invocations).toStrictEqual([
    ['Layout.getSideBarPosition'],
    ['ContextMenu.show2', 0, MenuEntryId.ActivityBar, 0, 0, { menuId: MenuEntryId.ActivityBar, targetViewletId: '' }],
    ['Layout.getSideBarPosition'],
    ['ContextMenu.show2', 0, MenuEntryId.ActivityBar, 500, 1000, { menuId: MenuEntryId.ActivityBar, targetViewletId: '' }],
  ])
})
