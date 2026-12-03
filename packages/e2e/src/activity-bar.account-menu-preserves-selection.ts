import type { Test } from '@lvce-editor/test-with-playwright'

// WebKit coverage is pending for this activity bar interaction.
export const skip = ['webkit']

export const name = 'activity-bar.account-menu-preserves-selection'

export const test: Test = async ({ ActivityBar, expect, Locator }) => {
  const explorer = Locator('.ActivityBarItem[title="Explorer"]')
  const signIn = Locator('.MenuItem', { hasText: 'Sign In' })

  await ActivityBar.setAccountEnabled(true)
  await ActivityBar.handleClickAccount(300, 300)

  await expect(signIn).toBeVisible()
  await expect(explorer).toHaveAttribute('aria-selected', 'true')
}
