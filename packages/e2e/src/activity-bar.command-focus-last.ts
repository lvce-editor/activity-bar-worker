import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'activity-bar.command-focus-last'

export const test: Test = async ({ ActivityBar, Command, expect, Locator }) => {
  await Command.execute('ActivityBar.handleFocus')
  await ActivityBar.focusLast()

  const settings = Locator('.ActivityBarItem[title="Settings"]')
  await expect(settings).toHaveClass('FocusOutline')
}
