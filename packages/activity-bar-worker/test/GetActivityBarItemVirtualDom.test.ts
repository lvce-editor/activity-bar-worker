import { expect, test } from '@jest/globals'
import type { ActivityBarItem } from '../src/parts/ActivityBarItem/ActivityBarItem.ts'
import * as ActivityBarItemFlags from '../src/parts/ActivityBarItemFlags/ActivityBarItemFlags.ts'
import * as DropIndicatorPosition from '../src/parts/DropIndicatorPosition/DropIndicatorPosition.ts'
import { getActivityBarItemVirtualDom } from '../src/parts/GetActivityBarItemVirtualDom/GetActivityBarItemVirtualDom.ts'
import { getActivityBarItemWithBadgeDom } from '../src/parts/GetActivityBarItemWithBadgeDom/GetActivityBarItemWithBadgeDom.ts'

test('getActivityBarItemVirtualDom uses badge dom when badgeText is present', () => {
  const item: ActivityBarItem = {
    badgeIcon: '',
    badgeText: '3',
    customIconClass: '',
    customIconUrl: '',
    enabled: false,
    flags: 0,
    hasPopup: false,
    icon: 'Explorer',
    id: '',
    keyShortcuts: '',
    preferredLocation: 0,
    title: 'Explorer',
  }

  const result = getActivityBarItemVirtualDom(item)

  expect(result).toStrictEqual(getActivityBarItemWithBadgeDom(item))
})

test('getActivityBarItemVirtualDom adds item id as name', () => {
  const item: ActivityBarItem = {
    badgeIcon: '',
    badgeText: '',
    customIconClass: '',
    customIconUrl: '',
    enabled: false,
    flags: 0,
    hasPopup: false,
    icon: 'SettingsGear',
    id: 'Settings',
    keyShortcuts: '',
    preferredLocation: 0,
    title: 'Settings',
  }

  const result = getActivityBarItemVirtualDom(item)

  expect(result[0]).toMatchObject({
    name: 'Settings',
    title: 'Settings',
  })
})

test('getActivityBarItemVirtualDom renders drop indicator classes only for the matching item', () => {
  const item: ActivityBarItem = {
    badgeIcon: '',
    badgeText: '',
    customIconClass: '',
    customIconUrl: '',
    enabled: false,
    flags: ActivityBarItemFlags.Tab,
    hasPopup: false,
    icon: 'Search',
    id: 'Search',
    keyShortcuts: '',
    preferredLocation: 0,
    title: 'Search',
  }

  const before = getActivityBarItemVirtualDom(item, {
    draggable: true,
    dropIndicator: { id: 'Search', position: DropIndicatorPosition.Before as DropIndicatorPosition.Position },
  })[0]
  expect(before).toMatchObject({ className: expect.stringContaining('ActivityBarItemDropBefore'), draggable: true })
  expect(before).not.toHaveProperty('style')
  const after = getActivityBarItemVirtualDom(item, {
    draggable: true,
    dropIndicator: { id: 'Search', position: DropIndicatorPosition.After as DropIndicatorPosition.Position },
  })[0]
  expect(after.className).toContain('ActivityBarItemDropAfter')
  const unmatched = getActivityBarItemVirtualDom(item, {
    draggable: false,
    dropIndicator: { id: 'Explorer', position: DropIndicatorPosition.After as DropIndicatorPosition.Position },
  })[0]
  expect(unmatched.className).not.toContain('ActivityBarItemDrop')
  expect(unmatched).not.toHaveProperty('style')
})
