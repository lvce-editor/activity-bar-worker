import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'activity-bar.focus'

// Requires the activity bar commands and layout state in the full editor fixture.
export const skip = 1

export const test: Test = async ({ Command, expect, Locator }) => {
  await Command.execute('ActivityBar.handleFocus')

  const activityBar = Locator('.ActivityBar')
  const explorer = Locator('.ActivityBarItem[title="Explorer"]')

  await expect(activityBar).toBeFocused()
  await expect(explorer).toHaveClass('FocusOutline')
}
