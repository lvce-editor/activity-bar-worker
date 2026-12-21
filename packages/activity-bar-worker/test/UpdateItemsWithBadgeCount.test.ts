import { expect, test } from '@jest/globals'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import type { ActivityBarItem } from '../src/parts/ActivityBarItem/ActivityBarItem.ts'
import { updateItemsWithBadgeCount } from '../src/parts/UpdateItemsWithBadgeCount/UpdateItemsWithBadgeCount.ts'

test('updateItemsWithBadgeCount updates badgeText with count', async () => {
  RendererWorker.registerMockRpc({
    'Layout.getBadgeCounts'() {
      return { item1: 5, item2: 0, item3: 10 }
    },
  })
  const items: readonly ActivityBarItem[] = [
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
    {
      badgeIcon: '',
      badgeText: '',
      customIconClass: '',
      customIconUrl: '',
      enabled: false,
      flags: 0,
      hasPopup: false,
      icon: 'icon2',
      id: 'item2',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Item 2',
    },
    {
      badgeIcon: '',
      badgeText: '',
      customIconClass: '',
      customIconUrl: '',
      enabled: false,
      flags: 0,
      hasPopup: false,
      icon: 'icon3',
      id: 'item3',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Item 3',
    },
  ]

  const result: readonly ActivityBarItem[] = await updateItemsWithBadgeCount(items)

  expect(result[0].badgeText).toBe('5')
  expect(result[1].badgeText).toBe('')
  expect(result[2].badgeText).toBe('10')
  expect(result[0].id).toBe('item1')
  expect(result[1].id).toBe('item2')
  expect(result[2].id).toBe('item3')
})

test('updateItemsWithBadgeCount sets empty badgeText for zero count', async () => {
  RendererWorker.registerMockRpc({
    'Layout.getBadgeCounts'() {
      return { item1: 0 }
    },
  })
  const items: readonly ActivityBarItem[] = [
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

  const result: readonly ActivityBarItem[] = await updateItemsWithBadgeCount(items)

  expect(result[0].badgeText).toBe('')
})

test('updateItemsWithBadgeCount sets empty badgeText for missing count', async () => {
  RendererWorker.registerMockRpc({
    'Layout.getBadgeCounts'() {
      return {}
    },
  })
  const items: readonly ActivityBarItem[] = [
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

  const result: readonly ActivityBarItem[] = await updateItemsWithBadgeCount(items)

  expect(result[0].badgeText).toBe('')
})

test('updateItemsWithBadgeCount preserves other item properties', async () => {
  RendererWorker.registerMockRpc({
    'Layout.getBadgeCounts'() {
      return { item1: 3 }
    },
  })
  const items: readonly ActivityBarItem[] = [
    {
      badgeIcon: 'badge-icon',
      badgeText: '',
      customIconClass: '',
      customIconUrl: '',
      enabled: false,
      flags: 1,
      hasPopup: false,
      icon: 'test-icon',
      id: 'item1',
      keyShortcuts: 'Ctrl+K',
      preferredLocation: 0,
      title: 'Test Item',
    },
  ]

  const result: readonly ActivityBarItem[] = await updateItemsWithBadgeCount(items)

  expect(result[0].badgeText).toBe('3')
  expect(result[0].flags).toBe(1)
  expect(result[0].icon).toBe('test-icon')
  expect(result[0].id).toBe('item1')
  expect(result[0].keyShortcuts).toBe('Ctrl+K')
  expect(result[0].title).toBe('Test Item')
  expect(result[0].badgeIcon).toBe('badge-icon')
})

test('updateItemsWithBadgeCount overwrites existing badgeText', async () => {
  RendererWorker.registerMockRpc({
    'Layout.getBadgeCounts'() {
      return { item1: 7 }
    },
  })
  const items: readonly ActivityBarItem[] = [
    {
      badgeIcon: '',
      badgeText: 'old',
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

  const result: readonly ActivityBarItem[] = await updateItemsWithBadgeCount(items)

  expect(result[0].badgeText).toBe('7')
})

test('updateItemsWithBadgeCount handles empty items array', async () => {
  RendererWorker.registerMockRpc({
    'Layout.getBadgeCounts'() {
      return {}
    },
  })
  const items: readonly ActivityBarItem[] = []

  const result: readonly ActivityBarItem[] = await updateItemsWithBadgeCount(items)

  expect(result).toStrictEqual([])
  expect(result.length).toBe(0)
})

test('updateItemsWithBadgeCount returns original items on error', async () => {
  RendererWorker.registerMockRpc({
    'Layout.getBadgeCounts'() {
      throw new Error('RPC error')
    },
  })
  const items: readonly ActivityBarItem[] = [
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

  const result: readonly ActivityBarItem[] = await updateItemsWithBadgeCount(items)

  expect(result).toBe(items)
  expect(result[0].badgeText).toBe('')
})

test('updateItemsWithBadgeCount handles multiple items with various counts', async () => {
  RendererWorker.registerMockRpc({
    'Layout.getBadgeCounts'() {
      return { item1: 1, item2: 99, item3: 0, item4: 1000, item5: 2518 }
    },
  })
  const items: readonly ActivityBarItem[] = [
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
    {
      badgeIcon: '',
      badgeText: '',
      customIconClass: '',
      customIconUrl: '',
      enabled: false,
      flags: 0,
      hasPopup: false,
      icon: 'icon2',
      id: 'item2',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Item 2',
    },
    {
      badgeIcon: '',
      badgeText: '',
      customIconClass: '',
      customIconUrl: '',
      enabled: false,
      flags: 0,
      hasPopup: false,
      icon: 'icon3',
      id: 'item3',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Item 3',
    },
    {
      badgeIcon: '',
      badgeText: '',
      customIconClass: '',
      customIconUrl: '',
      enabled: false,
      flags: 0,
      hasPopup: false,
      icon: 'icon4',
      id: 'item4',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Item 4',
    },
    {
      badgeIcon: '',
      badgeText: '',
      customIconClass: '',
      customIconUrl: '',
      enabled: false,
      flags: 0,
      hasPopup: false,
      icon: 'icon5',
      id: 'item5',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Item 5',
    },
  ]

  const result: readonly ActivityBarItem[] = await updateItemsWithBadgeCount(items)

  expect(result[0].badgeText).toBe('1')
  expect(result[1].badgeText).toBe('99')
  expect(result[2].badgeText).toBe('')
  expect(result[3].badgeText).toBe('1K')
  expect(result[4].badgeText).toBe('2K+')
})
