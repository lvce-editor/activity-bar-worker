import { expect, test } from '@jest/globals'
import type { ActivityBarItem } from '../src/parts/ActivityBarItem/ActivityBarItem.ts'
import * as ActivityBarItemFlags from '../src/parts/ActivityBarItemFlags/ActivityBarItemFlags.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import { resolveActiveViewIds } from '../src/parts/ResolveActiveViewIds/ResolveActiveViewIds.ts'

const items: readonly ActivityBarItem[] = [
  {
    badgeIcon: '',
    badgeText: '',
    customIconClass: '',
    customIconUrl: '',
    enabled: false,
    flags: 0,
    hasPopup: false,
    icon: 'files',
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
    flags: 0,
    hasPopup: false,
    icon: 'search',
    id: 'Search',
    keyShortcuts: '',
    preferredLocation: 0,
    title: 'Search',
  },
]

test('resolveActiveViewIds preserves explicit active views', () => {
  const state = {
    ...createDefaultState(),
    activityBarItems: items.map((item) => ({ ...item, flags: item.flags | ActivityBarItemFlags.Selected })),
    selectedIndex: 0,
  }
  expect(resolveActiveViewIds(state, items)).toStrictEqual(['Explorer', 'Search'])
})

test('resolveActiveViewIds returns no views when there is no legacy selection', () => {
  expect(resolveActiveViewIds(createDefaultState(), items)).toStrictEqual([])
})

test('resolveActiveViewIds migrates a legacy selection from existing items', () => {
  const state = { ...createDefaultState(), activityBarItems: items, selectedIndex: 1 }
  expect(resolveActiveViewIds(state, [])).toStrictEqual(['Search'])
})

test('resolveActiveViewIds migrates a legacy selection from rebuilt items', () => {
  const state = { ...createDefaultState(), selectedIndex: 0 }
  expect(resolveActiveViewIds(state, items)).toStrictEqual(['Explorer'])
})

test('resolveActiveViewIds ignores a missing legacy selection', () => {
  const state = { ...createDefaultState(), selectedIndex: 5 }
  expect(resolveActiveViewIds(state, items)).toStrictEqual([])
})
