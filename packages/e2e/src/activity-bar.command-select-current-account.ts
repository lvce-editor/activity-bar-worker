import type { Test } from '@lvce-editor/test-with-playwright'

// WebKit coverage is pending for this activity bar interaction.
export const skip = ['webkit']

export const name = 'activity-bar.command-select-current-account'

export const test: Test = async ({ ActivityBar, Command, expect, Locator }) => {
  await ActivityBar.setAccountEnabled(true)
  await Command.execute('ActivityBar.handleFocus')
  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright does not type this fixture call
  await Command.execute('ActivityBar.focusLast')
  await ActivityBar.focusPrevious()
  await ActivityBar.selectCurrent()

  const signIn = Locator('.MenuItem', { hasText: 'Sign In' })
  await expect(signIn).toBeVisible()
}
