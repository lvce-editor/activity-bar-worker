import type { Test } from '@lvce-editor/test-with-playwright'

// WebKit coverage is pending for this activity bar interaction.
export const skip = ['webkit']

export const name = 'activity-bar.settings.keyboard-shortcuts'

export const test: Test = async ({ ActivityBar, ContextMenu, expect, Locator }) => {
  // arrange
  await ActivityBar.handleClickSettings(300, 300)

  // act
  await ContextMenu.selectItem('Keyboard Shortcuts')

  // assert
  const tab = Locator('.MainTab[title="app://keybindings"]')
  await expect(tab).toBeVisible()
}
