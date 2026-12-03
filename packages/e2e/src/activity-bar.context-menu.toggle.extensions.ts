import type { Test } from '@lvce-editor/test-with-playwright'

// WebKit coverage is pending for this activity bar interaction.
export const skip = ['webkit']

export const name = 'activity-bar.context-menu.toggle.extensions'

export const test: Test = async ({ ActivityBar, ContextMenu, expect, Locator }) => {
  const extensions = Locator('.ActivityBarItem[title="Extensions"]')
  const settings = Locator('.ActivityBarItem[title="Settings"]')
  await expect(extensions).toBeVisible()
  await expect(settings).toHaveCount(1)

  await ActivityBar.handleContextMenu(300, 300, 0, 0)

  const menuItem = Locator('.MenuItem', { hasText: 'Extensions' })
  await expect(menuItem).toBeVisible()
  await ContextMenu.selectItem('Extensions')

  await expect(extensions).toHaveCount(0)
  await expect(settings).toHaveCount(1)
}
