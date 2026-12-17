import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'activity-bar.update-in-progress'

export const test: Test = async ({ ActivityBar, Command, expect, Locator }) => {
  await ActivityBar.setAccountEnabled(true)
  // assert
  const activityBar = Locator('.ActivityBar')
  await expect(activityBar).toBeVisible()

  // act
  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright does not type this fixture call
  await Command.execute('ActivityBar.handleUpdateStateChange', {
    progress: 0,
    state: 1,
  })

  // assert
  const itemAccount = Locator('.ActivityBarItem[title="Account"]')
  const itemSettings = Locator('.ActivityBarItem[title="Settings"]')
  await expect(itemAccount).toBeVisible()
  await expect(itemAccount).toHaveClass('MarginTopAuto')
  await expect(itemSettings).toBeVisible()
  await expect(itemSettings).toHaveClass('ActivityBarItemNested')
  const badge = itemSettings.locator('.ActivityBarItemBadge')
  await expect(badge).toBeVisible()
  const progressIcon = badge.locator('.MaskIconProgress')
  await expect(progressIcon).toBeVisible()
}
