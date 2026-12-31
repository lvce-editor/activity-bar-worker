import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'activity-bar.extension-long-view-title'

// Requires the integrated activity bar and extension host to register the view fixture.
export const skip = 1

export const test: Test = async ({ ActivityBar, expect, Extension, Locator }) => {
  await using _extension = await Extension.addWebExtension(import.meta.resolve('../fixtures/sample.activity-bar-long-view-title'))
  await ActivityBar.handleExtensionsChanged()
  await ActivityBar.resize({
    height: 384,
    width: 48,
    x: 0,
    y: 0,
  })

  const title = 'Activity Bar Long Title '.repeat(500)
  const activityBar = Locator('.ActivityBar')
  const contributedView = Locator('.ActivityBarItem').nth(5)
  const items = Locator('.ActivityBarItem')

  await expect(activityBar).toBeVisible()
  await expect(contributedView).toBeVisible()
  await expect(contributedView).toHaveAttribute('title', title)
  await expect(items).toHaveCount(8)
}
