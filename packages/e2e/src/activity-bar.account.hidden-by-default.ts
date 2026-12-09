import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'activity-bar.account.hidden-by-default'

// Requires an @lvce-editor/server version that bundles an activity bar worker with the account item disabled by default.
export const skip = 1

export const test: Test = async ({ expect, Locator }) => {
  const account = Locator('.ActivityBarItem[title="Account"]')
  const settings = Locator('.ActivityBarItem[title="Settings"]')

  // wait until the activity bar has rendered its bottom items
  await expect(settings).toBeVisible()
  await expect(settings).toHaveClass('MarginTopAuto')

  // the account item is hidden by default
  await expect(account).toHaveCount(0)
}
