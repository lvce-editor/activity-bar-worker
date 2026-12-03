import { expect, test } from '@jest/globals'
import type { ActivityBarState } from '../src/parts/ActivityBarState/ActivityBarState.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import { isEqual } from '../src/parts/DiffFocus/DiffFocus.ts'

test.each([
  [1, true, 1, true, true],
  [0, false, 0, true, false],
  [0, true, 1, true, false],
  [0, false, 5, true, false],
  [2, false, 2, false, true],
  [3, true, 3, true, true],
  [1, true, 1, false, false],
  [1, false, 1, true, false],
])('isEqual compares focus %i/%s with %i/%s', (oldFocus, oldFocused, newFocus, newFocused, expected) => {
  const oldState: ActivityBarState = { ...createDefaultState(), focus: oldFocus, focused: oldFocused }
  const newState: ActivityBarState = { ...createDefaultState(), focus: newFocus, focused: newFocused }

  expect(isEqual(oldState, newState)).toBe(expected)
})

test('isEqual returns true when both states are identical', () => {
  const state: ActivityBarState = {
    ...createDefaultState(),
    focus: 0,
    focused: false,
  }

  const result: boolean = isEqual(state, state)

  expect(result).toBe(true)
})
