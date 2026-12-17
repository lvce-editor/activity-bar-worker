import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'activity-bar.explorer'

export const test: Test = async ({ expect, Layout, Locator }) => {
  // assert
  await Layout.hideSideBar()
  const explorer = Locator('.ActivityBarItem[title="Explorer"]')
  await expect(explorer).toBeVisible()
  await expect(explorer).toHaveClass('IconFiles')
}
