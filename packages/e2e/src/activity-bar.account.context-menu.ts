import type { Test } from '@lvce-editor/test-with-playwright'

// WebKit coverage is pending for this activity bar interaction.
export const skip = ['webkit']

export const name = 'activity-bar.account.context-menu'

export const test: Test = async ({ ActivityBar, expect, Locator }) => {
  // arrange
  await ActivityBar.setAccountEnabled(true)

  // act
  await ActivityBar.handleClickAccount(0, 0)

  // assert
  const signIn = Locator('.MenuItem', {
    hasText: 'Sign In',
  })
  await expect(signIn).toBeVisible()

  // TODO check signed out state, maybe separate test
  // const signOut = Locator('.ContextMenuItem[title="Sign Out"]')
  // await expect(signOut).toHaveCount(0)
}
