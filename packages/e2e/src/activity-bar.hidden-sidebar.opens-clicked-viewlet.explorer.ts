import type { Test } from '@lvce-editor/test-with-playwright'

// WebKit coverage is pending for this activity bar interaction.
export const skip = ['webkit']

export const name = 'activity-bar.hidden-sidebar.opens-clicked-viewlet.explorer'

export const test: Test = async ({ Command, expect, Locator }) => {
  const sideBar = Locator('.SideBar')
  const sideBarHeaderTitle = Locator('.SideBarTitleAreaTitle')

  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright does not type this fixture call
  await Command.execute('Layout.hideSideBar')
  await expect(sideBar).toBeHidden()

  await Command.execute('ActivityBar.handleClickIndex', 0, 0, 0, 0)
  await expect(sideBar).toBeVisible()
  await expect(sideBarHeaderTitle).toHaveText('Explorer')

  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright does not type this fixture call
  await Command.execute('Layout.hideSideBar')
  await expect(sideBar).toBeHidden()

  await Command.execute('ActivityBar.handleClickIndex', 0, 0, 0, 0)
  await expect(sideBar).toBeVisible()
  await expect(sideBarHeaderTitle).toHaveText('Explorer')
}
