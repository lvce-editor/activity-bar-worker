import { test, expect } from '@jest/globals'
import * as ActivityBarItemFlags from '../src/parts/ActivityBarItemFlags/ActivityBarItemFlags.ts'
import * as CreateDefaultState from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as GetActivityBarItems from '../src/parts/GetActivityBarItems/GetActivityBarItems.ts'

test('GetActivityBarItems.getActivityBarItems should return array of ActivityBarItem', () => {
  const state = CreateDefaultState.createDefaultState()
  const result = GetActivityBarItems.getActivityBarItems(state)

  expect(Array.isArray(result)).toBe(true)
  expect(result.length).toBeGreaterThan(0)
})

test('GetActivityBarItems.getActivityBarItems should return array with correct structure', () => {
  const state = CreateDefaultState.createDefaultState()
  const result = GetActivityBarItems.getActivityBarItems(state)

  expect(Array.isArray(result)).toBe(true)
  expect(result.length).toBeGreaterThan(0)
})

test('GetActivityBarItems.getActivityBarItems should return items with correct structure', () => {
  const state = CreateDefaultState.createDefaultState()
  const result = GetActivityBarItems.getActivityBarItems(state)

  for (const item of result) {
    expect(item).toHaveProperty('id')
    expect(item).toHaveProperty('title')
    expect(item).toHaveProperty('icon')
    expect(item).toHaveProperty('flags')
    expect(item).toHaveProperty('keyShortcuts')

    expect(typeof item.id).toBe('string')
    expect(typeof item.title).toBe('string')
    expect(typeof item.icon).toBe('string')
    expect(typeof item.flags).toBe('number')
    expect(typeof item.keyShortcuts).toBe('string')
    expect(item.preferredLocation).toBe(0)
    expect(item.badgeIcon).toBe('')
    expect(item.badgeText).toBe('')
    expect(item.customIconClass).toBe('')
    expect(item.customIconUrl).toBe('')
    expect(item.enabled).toBe(false)
    expect(item.hasPopup).toBe(item.id === 'Settings' || item.id === 'Account')
  }
})

test('GetActivityBarItems.getActivityBarItems should return expected number of items when accountEnabled is false', () => {
  const state = { ...CreateDefaultState.createDefaultState(), accountEnabled: false }
  const result = GetActivityBarItems.getActivityBarItems(state)

  // 5 enabled tabs + 1 on-demand References tab + 1 settings button
  expect(result.length).toBe(7)
  expect(result.find((item) => item.id === 'Settings')?.hasPopup).toBe(true)
})

test('GetActivityBarItems.getActivityBarItems should return expected number of items when accountEnabled is true', () => {
  const state = { ...CreateDefaultState.createDefaultState(), accountEnabled: true }
  const result = GetActivityBarItems.getActivityBarItems(state)

  // 5 enabled tabs + 1 on-demand References tab + 1 account button + 1 settings button
  expect(result.length).toBe(8)
})

test('GetActivityBarItems.getActivityBarItems should not include running extensions', () => {
  const state = CreateDefaultState.createDefaultState()
  const result = GetActivityBarItems.getActivityBarItems(state)

  expect(result.some((item) => item.id === 'RunningExtensions')).toBe(false)
})

test('GetActivityBarItems.getActivityBarItems should have unique IDs', () => {
  const state = CreateDefaultState.createDefaultState()
  const result = GetActivityBarItems.getActivityBarItems(state)
  const ids = result.map((item) => item.id)
  expect(ids.filter((id, index) => ids.indexOf(id) !== index)).toStrictEqual([])
})

test('GetActivityBarItems.getActivityBarItems should have non-empty titles', () => {
  const state = CreateDefaultState.createDefaultState()
  const result = GetActivityBarItems.getActivityBarItems(state)

  for (const item of result) {
    expect(item.title.length).toBeGreaterThan(0)
  }
})

test('GetActivityBarItems.getActivityBarItems includes References hidden by default', () => {
  const state = CreateDefaultState.createDefaultState()
  const result = GetActivityBarItems.getActivityBarItems(state)

  const referencesItem = result.find((item) => item.id === 'References')
  expect(referencesItem).toStrictEqual({
    badgeIcon: '',
    badgeText: '',
    customIconClass: '',
    customIconUrl: '',
    enabled: false,
    flags: ActivityBarItemFlags.Tab,
    hasPopup: false,
    icon: 'References',
    id: 'References',
    keyShortcuts: '',
    preferredLocation: 0,
    title: 'References',
  })
})

test('GetActivityBarItems.getActivityBarItems preserves an activated References item', () => {
  const state = {
    ...CreateDefaultState.createDefaultState(),
    activityBarItems: [
      {
        badgeIcon: '',
        badgeText: '',
        customIconClass: '',
        customIconUrl: '',
        enabled: false,
        flags: ActivityBarItemFlags.Tab | ActivityBarItemFlags.Enabled,
        hasPopup: false,
        icon: 'References',
        id: 'References',
        keyShortcuts: '',
        preferredLocation: 0,
        title: 'References',
      },
    ],
  }
  const result = GetActivityBarItems.getActivityBarItems(state)

  const referencesItem = result.find((item) => item.id === 'References')
  expect(referencesItem).toBeDefined()
  expect(referencesItem!.flags & ActivityBarItemFlags.Enabled).toBe(ActivityBarItemFlags.Enabled)
})

test('GetActivityBarItems.getActivityBarItems should include account button when accountEnabled is true', () => {
  const state = { ...CreateDefaultState.createDefaultState(), accountEnabled: true }
  const result = GetActivityBarItems.getActivityBarItems(state)

  const accountItem = result.find((item) => item.id === 'Account')
  expect(accountItem).toBeDefined()
  expect(accountItem?.icon).toBe('Account')
  expect(accountItem?.title).toBe('Account')
  expect(accountItem?.hasPopup).toBe(true)
})

test('GetActivityBarItems.getActivityBarItems should only apply MarginTop to the first bottom item when accountEnabled is true', () => {
  const state = { ...CreateDefaultState.createDefaultState(), accountEnabled: true }
  const result = GetActivityBarItems.getActivityBarItems(state)

  const accountItem = result.find((item) => item.id === 'Account')
  const settingsItem = result.find((item) => item.id === 'Settings')

  if (!accountItem || !settingsItem) {
    throw new Error('expected account and settings items to be present')
  }

  expect(accountItem.flags & ActivityBarItemFlags.MarginTop).toBe(ActivityBarItemFlags.MarginTop)
  expect(settingsItem.flags & ActivityBarItemFlags.MarginTop).toBe(0)
})

test('GetActivityBarItems.getActivityBarItems should not include account button when accountEnabled is false', () => {
  const state = { ...CreateDefaultState.createDefaultState(), accountEnabled: false }
  const result = GetActivityBarItems.getActivityBarItems(state)

  const accountItem = result.find((item) => item.id === 'Account')
  expect(accountItem).toBeUndefined()
})
