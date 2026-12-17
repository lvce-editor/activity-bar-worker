import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'activity-bar.command-select-current-settings'

export const test: Test = async ({ ActivityBar, Command, expect, Locator }) => {
  await Command.execute('ActivityBar.handleFocus')
  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright does not type this fixture call
  await Command.execute('ActivityBar.focusLast')
  await ActivityBar.selectCurrent()

  const commandPalette = Locator('.MenuItem', { hasText: 'Command Palette' })
  await expect(commandPalette).toBeVisible()
}
