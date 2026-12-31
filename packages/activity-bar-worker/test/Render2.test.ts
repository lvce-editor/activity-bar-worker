import { beforeEach, expect, jest, test } from '@jest/globals'
import { WhenExpression } from '@lvce-editor/constants'
import { createMockRpc } from '@lvce-editor/rpc'
import { RendererProcess } from '@lvce-editor/rpc-registry'
import type { ActivityBarState } from '../src/parts/ActivityBarState/ActivityBarState.ts'
import * as ActivityBarStates from '../src/parts/ActivityBarStates/ActivityBarStates.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as Diff2 from '../src/parts/Diff2/Diff2.ts'
import * as DiffType from '../src/parts/DiffType/DiffType.ts'
import * as FocusId from '../src/parts/FocusId/FocusId.ts'
import * as Render2 from '../src/parts/Render2/Render2.ts'

beforeEach(() => {
  ActivityBarStates.clear()
})

test('render2 updates states in registry and returns commands', async () => {
  const uid = 123
  const oldState: ActivityBarState = { ...createDefaultState(), focusedIndex: 0, uid }
  const newState: ActivityBarState = { ...createDefaultState(), focusedIndex: 1, uid }
  ActivityBarStates.set(uid, oldState, newState)
  const diffResult: readonly number[] = [DiffType.RenderItems]

  const commands = await Render2.render2(uid, diffResult)

  expect(commands).toBeDefined()
  expect(Array.isArray(commands)).toBe(true)
  const { newState: storedNewState, oldState: storedOldState } = ActivityBarStates.get(uid)
  expect(storedOldState).toStrictEqual(storedNewState)
})

test('render2 returns empty commands array for empty diffResult', async () => {
  const uid = 456
  const state: ActivityBarState = { ...createDefaultState(), focusedIndex: 1, uid }
  ActivityBarStates.set(uid, state, state)
  const diffResult: readonly number[] = []

  const commands = await Render2.render2(uid, diffResult)

  expect(commands).toStrictEqual([])
})

test('render2 handles multiple diff types', async () => {
  const uid = 789
  const oldState: ActivityBarState = { ...createDefaultState(), focusedIndex: 0, uid }
  const newState: ActivityBarState = { ...createDefaultState(), focusedIndex: 1, uid }
  ActivityBarStates.set(uid, oldState, newState)
  const diffResult: readonly number[] = [DiffType.RenderItems, DiffType.RenderCss]

  const commands = await Render2.render2(uid, diffResult)

  expect(commands.length).toBeGreaterThan(0)
})

test('render2 updates registry states correctly', async () => {
  const uid = 111
  const oldState: ActivityBarState = { ...createDefaultState(), focusedIndex: 0, uid }
  const newState: ActivityBarState = { ...createDefaultState(), focusedIndex: 1, uid }
  ActivityBarStates.set(uid, oldState, newState)
  const diffResult: readonly number[] = [DiffType.RenderFocusContext]

  await Render2.render2(uid, diffResult)

  const { newState: storedNewState, oldState: storedOldState } = ActivityBarStates.get(uid)
  expect(storedOldState.focusedIndex).toBe(1)
  expect(storedNewState.focusedIndex).toBe(1)
  expect(storedOldState).toStrictEqual(storedNewState)
})

test('render2 queues renderer commands and returns a lightweight commit marker', async () => {
  const queueCommands = jest.fn((_uid: number, _commands: readonly unknown[], _applyIfMounted: boolean) => 17)
  RendererProcess.set(createMockRpc({ commandMap: { 'Viewlet.queueCommands': queueCommands } }))
  const uid = 222
  const oldState: ActivityBarState = { ...createDefaultState(), uid }
  const newState: ActivityBarState = { ...oldState, activityBarItems: [] }
  ActivityBarStates.set(uid, oldState, newState)

  const result = await Render2.render2(uid, [DiffType.RenderItems])

  expect(queueCommands).toHaveBeenCalledWith(uid, [['Viewlet.setDom2', uid, []]], false)
  expect(result).toStrictEqual([['Viewlet.commitPending', uid, 17]])
})

test('render2 leaves focus context management with the renderer worker', async () => {
  const queueCommands = jest.fn((_uid: number, _commands: readonly unknown[], _applyIfMounted: boolean) => 23)
  RendererProcess.set(createMockRpc({ commandMap: { 'Viewlet.queueCommands': queueCommands } }))
  const uid = 333
  const oldState: ActivityBarState = { ...createDefaultState(), uid }
  const newState: ActivityBarState = { ...oldState, focus: FocusId.List }
  ActivityBarStates.set(uid, oldState, newState)

  const result = await Render2.render2(uid, [DiffType.RenderFocusContext])

  expect(queueCommands).toHaveBeenCalledWith(uid, [['Viewlet.focusSelector', uid, '#ActivityBar']], false)
  expect(result).toStrictEqual([
    ['Viewlet.setFocusContext', uid, WhenExpression.FocusActivityBar],
    ['Viewlet.commitPending', uid, 23],
  ])
})

test('render2 renders state changes that happened after diff2 was computed', async () => {
  const queueCommands = jest.fn((_uid: number, _commands: readonly unknown[], _applyIfMounted: boolean) => 31)
  RendererProcess.set(createMockRpc({ commandMap: { 'Viewlet.queueCommands': queueCommands } }))
  const uid = 555
  const state: ActivityBarState = { ...createDefaultState(), uid }
  ActivityBarStates.set(uid, state, state)
  const staleDiffResult = Diff2.diff2(uid)
  ActivityBarStates.set(uid, state, { ...state, focus: FocusId.List, focused: true })

  const result = await Render2.render2(uid, staleDiffResult)

  expect(staleDiffResult).toStrictEqual([])
  expect(queueCommands).toHaveBeenCalledWith(uid, [['Viewlet.focusSelector', uid, '#ActivityBar']], false)
  expect(result).toStrictEqual([
    ['Viewlet.setFocusContext', uid, WhenExpression.FocusActivityBar],
    ['Viewlet.commitPending', uid, 31],
  ])
  expect(Diff2.diff2(uid)).toStrictEqual([])
})

test('render2 skips queueCommands when there are no renderer commands', async () => {
  const queueCommands = jest.fn((_uid: number, _commands: readonly unknown[], _applyIfMounted: boolean) => 29)
  RendererProcess.set(createMockRpc({ commandMap: { 'Viewlet.queueCommands': queueCommands } }))
  const uid = 444
  const state: ActivityBarState = { ...createDefaultState(), uid }
  ActivityBarStates.set(uid, state, state)

  const result = await Render2.render2(uid, [])

  expect(queueCommands).not.toHaveBeenCalled()
  expect(result).toStrictEqual([])
})

test('render2 applies a content update of a mounted view directly', async () => {
  const queueCommands = jest.fn((_uid: number, _commands: readonly unknown[], _applyIfMounted: boolean) => 0)
  RendererProcess.set(createMockRpc({ commandMap: { 'Viewlet.queueCommands': queueCommands } }))
  const uid = 666
  const oldState: ActivityBarState = { ...createDefaultState(), initial: false, uid }
  const newState: ActivityBarState = { ...oldState, activityBarItems: [] }
  ActivityBarStates.set(uid, oldState, newState)

  const result = await Render2.render2(uid, [DiffType.RenderItems])

  expect(queueCommands).toHaveBeenCalledWith(uid, expect.any(Array), true)
  expect(result).toStrictEqual([])
})

test('render2 commits when a content update is not applied immediately', async () => {
  const queueCommands = jest.fn((_uid: number, _commands: readonly unknown[], _applyIfMounted: boolean) => 37)
  RendererProcess.set(createMockRpc({ commandMap: { 'Viewlet.queueCommands': queueCommands } }))
  const uid = 777
  const oldState: ActivityBarState = { ...createDefaultState(), initial: false, uid }
  const newState: ActivityBarState = { ...oldState, activityBarItems: [] }
  ActivityBarStates.set(uid, oldState, newState)

  const result = await Render2.render2(uid, [DiffType.RenderItems])

  expect(queueCommands).toHaveBeenCalledWith(uid, expect.any(Array), true)
  expect(result).toStrictEqual([['Viewlet.commitPending', uid, 37]])
})

test('render2 commits the first render of a view even when it is mounted', async () => {
  const queueCommands = jest.fn((_uid: number, _commands: readonly unknown[], _applyIfMounted: boolean) => 41)
  RendererProcess.set(createMockRpc({ commandMap: { 'Viewlet.queueCommands': queueCommands } }))
  const uid = 888
  const oldState: ActivityBarState = { ...createDefaultState(), initial: true, uid }
  const newState: ActivityBarState = { ...oldState, activityBarItems: [], initial: false }
  ActivityBarStates.set(uid, oldState, newState)

  const result = await Render2.render2(uid, [DiffType.RenderItems])

  expect(queueCommands).toHaveBeenCalledWith(uid, expect.any(Array), false)
  expect(result).toStrictEqual([['Viewlet.commitPending', uid, 41]])
})
