import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'activity-bar.extension-invalid-view-entries'

// Requires the integrated activity bar and extension host to register the view fixture.
export const skip = 1

export const test: Test = async ({ ActivityBar, expect, Extension, Locator }) => {
  await using _extension = await Extension.addWebExtension(import.meta.resolve('../fixtures/sample.activity-bar-invalid-view-entries'))
  await ActivityBar.handleExtensionsChanged()
  await ActivityBar.resize({
    height: 384,
    width: 48,
    x: 0,
    y: 0,
  })

  const activityBar = Locator('.ActivityBar')
  const items = Locator('.ActivityBarItem')
  const validView = Locator('.ActivityBarItem[title="Valid After Invalid"]')
  await expect(activityBar).toBeVisible()
  await expect(items).toHaveCount(8)
  await expect(validView).toBeVisible()
  await expect(validView).toHaveAttribute('role', 'tab')
}
