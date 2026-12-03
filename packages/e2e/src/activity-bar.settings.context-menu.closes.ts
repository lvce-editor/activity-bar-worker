import type { Test } from '@lvce-editor/test-with-playwright'

// WebKit coverage is pending for this activity bar interaction.
export const skip = ['webkit']

export const name = 'activity-bar.settings.context-menu.closes'

export const test: Test = async ({ ActivityBar, ContextMenu, expect, Locator }) => {
  await ActivityBar.handleClickSettings(300, 300)

  await ContextMenu.selectItem('Settings')

  const menuItem = Locator('.ContextMenuItem[title="Settings"]')
  const tab = Locator('.MainTab[title="app:///settings.json"]')

  await expect(tab).toBeVisible()
  await expect(menuItem).toHaveCount(0)
}
