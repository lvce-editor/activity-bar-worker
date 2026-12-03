import type { Test } from '@lvce-editor/test-with-playwright'

// WebKit coverage is pending for this activity bar interaction.
export const skip = ['webkit']

export const name = 'activity-bar.settings.context-menu'

export const test: Test = async ({ ActivityBar, ContextMenu, expect, Locator }) => {
  // arrange
  await ActivityBar.handleClickSettings(300, 300)

  // act
  await ContextMenu.selectItem('Settings')

  // assert
  const tab = Locator('.MainTab[title="app:///settings.json"]')
  await expect(tab).toBeVisible()
}
