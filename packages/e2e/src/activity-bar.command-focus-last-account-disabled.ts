import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'activity-bar.command-focus-last-account-disabled'

export const test: Test = async ({ ActivityBar, Command, expect, Locator }) => {
  await ActivityBar.setAccountEnabled(false)
  await Command.execute('ActivityBar.handleFocus')
  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright does not type this fixture call
  await Command.execute('ActivityBar.focusLast')

  const account = Locator('.ActivityBarItem[title="Account"]')
  const settings = Locator('.ActivityBarItem[title="Settings"]')
  await expect(account).toHaveCount(0)
  await expect(settings).toHaveClass('FocusOutline')
}
