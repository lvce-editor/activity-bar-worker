import type { Test } from '@lvce-editor/test-with-playwright'

// WebKit coverage is pending for this activity bar interaction.
export const skip = ['webkit']

export const name = 'activity-bar.hidden-sidebar.opens-clicked-viewlet.explorer'

export const test: Test = async ({ Command, expect, Layout, Locator }) => {
  const sideBar = Locator('.SideBar')
  const sideBarHeaderTitle = Locator('.SideBarTitleAreaTitle')

  await Layout.hideSideBar()
  await expect(sideBar).toBeHidden()

  await Command.execute('ActivityBar.handleClickIndex', 0, 0, 0, 0)
  await expect(sideBar).toBeVisible()
  await expect(sideBarHeaderTitle).toHaveText('Explorer')

  await Layout.hideSideBar()
  await expect(sideBar).toBeHidden()

  await Command.execute('ActivityBar.handleClickIndex', 0, 0, 0, 0)
  await expect(sideBar).toBeVisible()
  await expect(sideBarHeaderTitle).toHaveText('Explorer')
}
