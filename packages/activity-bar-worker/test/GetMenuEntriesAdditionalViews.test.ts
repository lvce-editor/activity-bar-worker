import { expect, test } from '@jest/globals'
import { MenuItemFlags } from '@lvce-editor/constants'
import type { ActivityBarItem } from '../src/parts/ActivityBarItem/ActivityBarItem.ts'
import type { ActivityBarState } from '../src/parts/ActivityBarState/ActivityBarState.ts'
import * as ActivityBarItemFlags from '../src/parts/ActivityBarItemFlags/ActivityBarItemFlags.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import { getMenuEntriesAdditionalViews } from '../src/parts/GetMenuEntriesAdditionalViews/GetMenuEntriesAdditionalViews.ts'
import { ACCOUNT_MENU_ID } from '../src/parts/HandleClickAccount/HandleClickAccount.ts'

test('getMenuEntriesAdditionalViews returns empty array when no items are hidden', () => {
  const items: readonly ActivityBarItem[] = [
    {
      badgeIcon: '',
      badgeText: '',
      customIconClass: '',
      customIconUrl: '',
      enabled: false,
      flags: ActivityBarItemFlags.Enabled,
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
      flags: ActivityBarItemFlags.Enabled,
      hasPopup: false,
      icon: 'icon2',
      id: 'item2',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Item 2',
    },
  ]

  const state: ActivityBarState = {
    ...createDefaultState(),
    activityBarItems: items,
    height: 400,
    itemHeight: 48,
  }

  const result = getMenuEntriesAdditionalViews(state)

  expect(result).toStrictEqual([])
})

test('getMenuEntriesAdditionalViews returns the destination for Move To', () => {
  const result = getMenuEntriesAdditionalViews(createDefaultState(), { action: 'moveTo', viewletId: 'Explorer' })
  expect(result).toStrictEqual([
    {
      args: ['Explorer'],
      command: 'Layout.moveViewletToSecondarySideBar',
      flags: MenuItemFlags.None,
      id: 'moveToSecondarySideBar',
      label: 'Secondary Side Bar',
    },
  ])
})

test('getMenuEntriesAdditionalViews returns empty array when all items fit in visible area', () => {
  const items: readonly ActivityBarItem[] = [
    {
      badgeIcon: '',
      badgeText: '',
      customIconClass: '',
      customIconUrl: '',
      enabled: false,
      flags: ActivityBarItemFlags.Enabled,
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
      flags: ActivityBarItemFlags.Enabled,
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
      flags: ActivityBarItemFlags.Enabled,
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
      flags: ActivityBarItemFlags.Enabled,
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
      flags: ActivityBarItemFlags.Enabled,
      hasPopup: false,
      icon: 'icon5',
      id: 'item5',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Item 5',
    },
    {
      badgeIcon: '',
      badgeText: '',
      customIconClass: '',
      customIconUrl: '',
      enabled: false,
      flags: ActivityBarItemFlags.Enabled,
      hasPopup: false,
      icon: 'icon6',
      id: 'item6',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Item 6',
    },
    {
      badgeIcon: '',
      badgeText: '',
      customIconClass: '',
      customIconUrl: '',
      enabled: false,
      flags: ActivityBarItemFlags.Enabled,
      hasPopup: false,
      icon: 'icon7',
      id: 'item7',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Item 7',
    },
    {
      badgeIcon: '',
      badgeText: '',
      customIconClass: '',
      customIconUrl: '',
      enabled: false,
      flags: ActivityBarItemFlags.Enabled,
      hasPopup: false,
      icon: 'icon8',
      id: 'item8',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Item 8',
    },
  ]

  const state: ActivityBarState = {
    ...createDefaultState(),
    activityBarItems: items,
    height: 400,
    itemHeight: 48,
  }

  const result = getMenuEntriesAdditionalViews(state)

  expect(result).toStrictEqual([])
})

test('getMenuEntriesAdditionalViews returns menu entries for hidden items', () => {
  const items: readonly ActivityBarItem[] = [
    {
      badgeIcon: '',
      badgeText: '',
      customIconClass: '',
      customIconUrl: '',
      enabled: false,
      flags: ActivityBarItemFlags.Enabled,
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
      flags: ActivityBarItemFlags.Enabled,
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
      flags: ActivityBarItemFlags.Enabled,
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
      flags: ActivityBarItemFlags.Enabled,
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
      flags: ActivityBarItemFlags.Enabled,
      hasPopup: false,
      icon: 'icon5',
      id: 'item5',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Item 5',
    },
    {
      badgeIcon: '',
      badgeText: '',
      customIconClass: '',
      customIconUrl: '',
      enabled: false,
      flags: ActivityBarItemFlags.Enabled,
      hasPopup: false,
      icon: 'icon6',
      id: 'item6',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Item 6',
    },
    {
      badgeIcon: '',
      badgeText: '',
      customIconClass: '',
      customIconUrl: '',
      enabled: false,
      flags: ActivityBarItemFlags.Enabled,
      hasPopup: false,
      icon: 'icon7',
      id: 'item7',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Item 7',
    },
    {
      badgeIcon: '',
      badgeText: '',
      customIconClass: '',
      customIconUrl: '',
      enabled: false,
      flags: ActivityBarItemFlags.Enabled,
      hasPopup: false,
      icon: 'icon8',
      id: 'item8',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Item 8',
    },
    {
      badgeIcon: '',
      badgeText: '',
      customIconClass: '',
      customIconUrl: '',
      enabled: false,
      flags: ActivityBarItemFlags.Enabled,
      hasPopup: false,
      icon: 'icon9',
      id: 'item9',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Item 9',
    },
    {
      badgeIcon: '',
      badgeText: '',
      customIconClass: '',
      customIconUrl: '',
      enabled: false,
      flags: ActivityBarItemFlags.Enabled,
      hasPopup: false,
      icon: 'icon10',
      id: 'item10',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Item 10',
    },
  ]

  const state: ActivityBarState = {
    ...createDefaultState(),
    activityBarItems: items,
    height: 400,
    itemHeight: 48,
  }

  const result = getMenuEntriesAdditionalViews(state)

  expect(result.length).toBeGreaterThan(0)
  expect(result[0].args).toStrictEqual(['item7'])
  expect(result[0].command).toBe('ActivityBar.handleClickOther')
  expect(result[0].flags).toBe(MenuItemFlags.None)
  expect(result[0].id).toBe('open-item7')
  expect(result[0].label).toBe('Item 7')
})

test('getMenuEntriesAdditionalViews maps hidden items to menu entries with correct structure', () => {
  const items: readonly ActivityBarItem[] = [
    {
      badgeIcon: '',
      badgeText: '',
      customIconClass: '',
      customIconUrl: '',
      enabled: false,
      flags: ActivityBarItemFlags.Enabled,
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
      flags: ActivityBarItemFlags.Enabled,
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
      flags: ActivityBarItemFlags.Enabled,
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
      flags: ActivityBarItemFlags.Enabled,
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
      flags: ActivityBarItemFlags.Enabled,
      hasPopup: false,
      icon: 'icon5',
      id: 'item5',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Item 5',
    },
    {
      badgeIcon: '',
      badgeText: '',
      customIconClass: '',
      customIconUrl: '',
      enabled: false,
      flags: ActivityBarItemFlags.Enabled,
      hasPopup: false,
      icon: 'icon6',
      id: 'item6',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Item 6',
    },
    {
      badgeIcon: '',
      badgeText: '',
      customIconClass: '',
      customIconUrl: '',
      enabled: false,
      flags: ActivityBarItemFlags.Enabled,
      hasPopup: false,
      icon: 'icon7',
      id: 'item7',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Item 7',
    },
    {
      badgeIcon: '',
      badgeText: '',
      customIconClass: '',
      customIconUrl: '',
      enabled: false,
      flags: ActivityBarItemFlags.Enabled,
      hasPopup: false,
      icon: 'icon8',
      id: 'item8',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Item 8',
    },
    {
      badgeIcon: '',
      badgeText: '',
      customIconClass: '',
      customIconUrl: '',
      enabled: false,
      flags: ActivityBarItemFlags.Enabled,
      hasPopup: false,
      icon: 'icon9',
      id: 'item9',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Item 9',
    },
    {
      badgeIcon: '',
      badgeText: '',
      customIconClass: '',
      customIconUrl: '',
      enabled: false,
      flags: ActivityBarItemFlags.Enabled,
      hasPopup: false,
      icon: 'icon10',
      id: 'item10',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Item 10',
    },
    {
      badgeIcon: '',
      badgeText: '',
      customIconClass: '',
      customIconUrl: '',
      enabled: false,
      flags: ActivityBarItemFlags.Enabled,
      hasPopup: false,
      icon: 'icon11',
      id: 'item11',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Item 11',
    },
  ]

  const state: ActivityBarState = {
    ...createDefaultState(),
    activityBarItems: items,
    height: 400,
    itemHeight: 48,
  }

  const result = getMenuEntriesAdditionalViews(state)

  for (const entry of result) {
    expect(entry.command).toBe('ActivityBar.handleClickOther')
    expect(entry.flags).toBe(MenuItemFlags.None)
    expect(entry.id).toBe(`open-${entry.args[0]}`)
    expect(typeof entry.label).toBe('string')
  }
})

test('getMenuEntriesAdditionalViews uses item title as label', () => {
  const items: readonly ActivityBarItem[] = [
    {
      badgeIcon: '',
      badgeText: '',
      customIconClass: '',
      customIconUrl: '',
      enabled: false,
      flags: ActivityBarItemFlags.Enabled,
      hasPopup: false,
      icon: 'icon1',
      id: 'custom-id-1',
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
      flags: ActivityBarItemFlags.Enabled,
      hasPopup: false,
      icon: 'icon2',
      id: 'custom-id-2',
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
      flags: ActivityBarItemFlags.Enabled,
      hasPopup: false,
      icon: 'icon3',
      id: 'custom-id-3',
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
      flags: ActivityBarItemFlags.Enabled,
      hasPopup: false,
      icon: 'icon4',
      id: 'custom-id-4',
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
      flags: ActivityBarItemFlags.Enabled,
      hasPopup: false,
      icon: 'icon5',
      id: 'custom-id-5',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Item 5',
    },
    {
      badgeIcon: '',
      badgeText: '',
      customIconClass: '',
      customIconUrl: '',
      enabled: false,
      flags: ActivityBarItemFlags.Enabled,
      hasPopup: false,
      icon: 'icon6',
      id: 'custom-id-6',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Item 6',
    },
    {
      badgeIcon: '',
      badgeText: '',
      customIconClass: '',
      customIconUrl: '',
      enabled: false,
      flags: ActivityBarItemFlags.Enabled,
      hasPopup: false,
      icon: 'icon7',
      id: 'custom-id-7',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Item 7',
    },
    {
      badgeIcon: '',
      badgeText: '',
      customIconClass: '',
      customIconUrl: '',
      enabled: false,
      flags: ActivityBarItemFlags.Enabled,
      hasPopup: false,
      icon: 'icon8',
      id: 'custom-id-8',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Item 8',
    },
    {
      badgeIcon: '',
      badgeText: '',
      customIconClass: '',
      customIconUrl: '',
      enabled: false,
      flags: ActivityBarItemFlags.Enabled,
      hasPopup: false,
      icon: 'icon9',
      id: 'custom-id-9',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Item 9',
    },
  ]

  const state: ActivityBarState = {
    ...createDefaultState(),
    activityBarItems: items,
    height: 400,
    itemHeight: 48,
  }

  const result = getMenuEntriesAdditionalViews(state)

  expect(result.length).toBeGreaterThan(0)
  expect(result[0].label).toBe('Item 7')
})

test('getMenuEntriesAdditionalViews handles different height and itemHeight values', () => {
  const items: readonly ActivityBarItem[] = [
    {
      badgeIcon: '',
      badgeText: '',
      customIconClass: '',
      customIconUrl: '',
      enabled: false,
      flags: ActivityBarItemFlags.Enabled,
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
      flags: ActivityBarItemFlags.Enabled,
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
      flags: ActivityBarItemFlags.Enabled,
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
      flags: ActivityBarItemFlags.Enabled,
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
      flags: ActivityBarItemFlags.Enabled,
      hasPopup: false,
      icon: 'icon5',
      id: 'item5',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Item 5',
    },
  ]

  const state: ActivityBarState = {
    ...createDefaultState(),
    activityBarItems: items,
    height: 100,
    itemHeight: 50,
  }

  const result = getMenuEntriesAdditionalViews(state)

  expect(result.length).toBe(4)
  expect(result[0].label).toBe('Item 1')
  expect(result[1].label).toBe('Item 2')
  expect(result[2].label).toBe('Item 3')
  expect(result[3].label).toBe('Item 4')
})

test('getMenuEntriesAdditionalViews handles many items', () => {
  const items: readonly ActivityBarItem[] = Array.from({ length: 20 }, (_, i) => ({
    badgeIcon: '',
    badgeText: '',
    customIconClass: '',
    customIconUrl: '',
    enabled: false,
    flags: ActivityBarItemFlags.Enabled,
    hasPopup: false,
    icon: `icon${i + 1}`,
    id: `item${i + 1}`,
    keyShortcuts: '',
    preferredLocation: 0,
    title: `Item ${i + 1}`,
  }))

  const state: ActivityBarState = {
    ...createDefaultState(),
    activityBarItems: items,
    height: 400,
    itemHeight: 48,
  }

  const result = getMenuEntriesAdditionalViews(state)

  expect(result.length).toBeGreaterThan(0)
  expect(result.every((entry) => entry.command === 'ActivityBar.handleClickOther')).toBe(true)
  expect(result.every((entry) => entry.flags === MenuItemFlags.None)).toBe(true)
  expect(result.every((entry) => entry.id === `open-${entry.args[0]}`)).toBe(true)
})

test('getMenuEntriesAdditionalViews returns Account as a submenu', () => {
  const items: readonly ActivityBarItem[] = [
    {
      badgeIcon: '',
      badgeText: '',
      customIconClass: '',
      customIconUrl: '',
      enabled: false,
      flags: ActivityBarItemFlags.Enabled,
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
      flags: ActivityBarItemFlags.Enabled,
      hasPopup: false,
      icon: 'account',
      id: 'Account',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Account',
    },
    {
      badgeIcon: '',
      badgeText: '',
      customIconClass: '',
      customIconUrl: '',
      enabled: false,
      flags: ActivityBarItemFlags.Enabled,
      hasPopup: false,
      icon: 'settings',
      id: 'Settings',
      keyShortcuts: '',
      preferredLocation: 0,
      title: 'Settings',
    },
  ]
  const state: ActivityBarState = {
    ...createDefaultState(),
    activityBarItems: items,
    height: 96,
    itemHeight: 48,
  }

  const result = getMenuEntriesAdditionalViews(state)

  expect(result).toStrictEqual([
    {
      args: ['Explorer'],
      command: 'ActivityBar.handleClickOther',
      flags: MenuItemFlags.None,
      id: 'open-Explorer',
      label: 'Explorer',
    },
    {
      args: [
        {
          menuId: ACCOUNT_MENU_ID,
        },
      ],
      command: '',
      flags: MenuItemFlags.SubMenu,
      id: ACCOUNT_MENU_ID,
      label: 'Account',
    },
  ])
})
