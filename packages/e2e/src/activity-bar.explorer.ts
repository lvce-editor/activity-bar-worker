import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'activity-bar.explorer'

export const test: Test = async ({ Command, expect, Locator }) => {
  // assert
  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright does not type this fixture call
  await Command.execute('Layout.hideSideBar')
  const explorer = Locator('.ActivityBarItem[title="Explorer"]')
  await expect(explorer).toBeVisible()
  await expect(explorer).toHaveClass('IconFiles')
}
