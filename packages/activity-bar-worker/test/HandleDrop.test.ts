import { beforeEach, expect, test } from '@jest/globals'
import { PlatformType } from '@lvce-editor/constants'
import { DragAndDropWorker } from '@lvce-editor/rpc-registry'
import type { ActivityBarState } from '../src/parts/ActivityBarState/ActivityBarState.ts'
import * as ActivityBarDragData from '../src/parts/ActivityBarDragData/ActivityBarDragData.ts'
import * as ActivityBarItemFlags from '../src/parts/ActivityBarItemFlags/ActivityBarItemFlags.ts'
import * as ActivityBarStates from '../src/parts/ActivityBarStates/ActivityBarStates.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as DropIndicatorPosition from '../src/parts/DropIndicatorPosition/DropIndicatorPosition.ts'
import { handleDrop } from '../src/parts/HandleDrop/HandleDrop.ts'

beforeEach(() => {
  ActivityBarStates.clear()
})

const run = async (state: ActivityBarState): Promise<ActivityBarState> => {
  const { uid } = state
  ActivityBarStates.set(uid, state, state)
  const command = ActivityBarStates.wrapAsyncCommand(handleDrop)
  await command(uid, 1)
  return ActivityBarStates.get(uid).newState
}

const item = (id: string, flags = ActivityBarItemFlags.Tab | ActivityBarItemFlags.Enabled): any => ({ flags, id })

test('clears an incomplete drag', async () => {
  const state = { ...createDefaultState(), draggedItemId: 'Explorer' }

  await expect(run(state)).resolves.toStrictEqual(createDefaultState())
})

test('ignores an unrelated drop', async () => {
  using mockRpc = DragAndDropWorker.registerMockRpc({
    'DragAndDrop.getDroppedItemsByDropId'() {
      return { strings: ['file:///tmp/test.txt'] }
    },
  })
  const state = {
    ...createDefaultState(),
    activityBarItems: [item('Explorer'), item('Search')],
    dragAndDropEnabled: true,
    draggedItemId: 'Explorer',
    dropIndicator: { id: 'Search', position: DropIndicatorPosition.After as DropIndicatorPosition.Position },
  }
  const { activityBarItems } = state

  await expect(run(state)).resolves.toMatchObject({ activityBarItems })
  expect(mockRpc.invocations).toStrictEqual([['DragAndDrop.getDroppedItemsByDropId', 1, false]])
})

test('ignores a drop with no retained strings', async () => {
  using mockRpc = DragAndDropWorker.registerMockRpc({
    'DragAndDrop.getDroppedItemsByDropId'() {
      return {}
    },
  })
  const items = [item('Explorer'), item('Search')]
  const state = {
    ...createDefaultState(),
    activityBarItems: items,
    dragAndDropEnabled: true,
    draggedItemId: 'Explorer',
    dropIndicator: { id: 'Search', position: DropIndicatorPosition.After as DropIndicatorPosition.Position },
  }

  await expect(run(state)).resolves.toMatchObject({ activityBarItems: items })
  expect(mockRpc.invocations).toHaveLength(1)
})

test('reorders an activity bar item and clears transient state', async () => {
  using mockRpc = DragAndDropWorker.registerMockRpc({
    'DragAndDrop.getDroppedItemsByDropId'() {
      return { strings: [ActivityBarDragData.getData('application/x-lvce-editor-activity-bar-item', 'Explorer')] }
    },
  })
  const items = [
    item('Explorer', ActivityBarItemFlags.Tab | ActivityBarItemFlags.Enabled | ActivityBarItemFlags.Selected),
    item('Search'),
    item('Source Control'),
  ]
  const state = {
    ...createDefaultState(),
    activityBarItems: items,
    dragAndDropEnabled: true,
    draggedItemId: 'Explorer',
    dropIndicator: { id: 'Source Control', position: DropIndicatorPosition.After as DropIndicatorPosition.Position },
    filteredItems: items,
    focused: true,
    focusedIndex: 0,
    platform: PlatformType.Electron,
  }

  const result = await run(state)

  expect(result.activityBarItems.map((entry) => entry.id)).toStrictEqual(['Search', 'Source Control', 'Explorer'])
  expect(result.draggedItemId).toBeUndefined()
  expect(result.dropIndicator).toBeUndefined()
  expect(result.selectedIndex).toBe(2)
  expect(result.focusedIndex).toBe(2)
  expect(mockRpc.invocations).toStrictEqual([['DragAndDrop.getDroppedItemsByDropId', 1, true]])
})

test('keeps selection and focus indexes when they have no matching item', async () => {
  using mockRpc = DragAndDropWorker.registerMockRpc({
    'DragAndDrop.getDroppedItemsByDropId'() {
      return { strings: [ActivityBarDragData.getData('application/x-lvce-editor-activity-bar-item', 'Explorer')] }
    },
  })
  const items = [item('Explorer'), item('Search'), item('Source Control')]
  const state = {
    ...createDefaultState(),
    activityBarItems: items,
    dragAndDropEnabled: true,
    draggedItemId: 'Explorer',
    dropIndicator: { id: 'Source Control', position: DropIndicatorPosition.After as DropIndicatorPosition.Position },
    filteredItems: items,
    focusedIndex: -1,
    selectedIndex: -1,
  }

  const result = await run(state)

  expect(result.selectedIndex).toBe(-1)
  expect(result.focusedIndex).toBe(-1)
  expect(mockRpc.invocations).toHaveLength(1)
})

test('validates drops using the configured type', async () => {
  using mockRpc = DragAndDropWorker.registerMockRpc({
    'DragAndDrop.getDroppedItemsByDropId'() {
      return { strings: [ActivityBarDragData.getData('application/x-custom-activity-bar-item', 'Explorer')] }
    },
  })
  const items = [item('Explorer'), item('Search')]
  const state = {
    ...createDefaultState(),
    activityBarItems: items,
    dragAndDropEnabled: true,
    dragAndDropMimeType: 'application/x-custom-activity-bar-item',
    draggedItemId: 'Explorer',
    dropIndicator: { id: 'Search', position: DropIndicatorPosition.After as DropIndicatorPosition.Position },
  }

  await expect(run(state)).resolves.toMatchObject({ activityBarItems: [items[1], items[0]] })
  expect(mockRpc.invocations).toHaveLength(1)
})
