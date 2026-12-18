import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'activity-bar.keyboard-navigation-space'

export const test: Test = async ({ Command, ComponentState, expect, KeyBoard, Locator }) => {
  // arrange
  const { uid } = await ComponentState.getComponent('ActivityBar')
  const activityBar = Locator('#ActivityBar')
  await Command.execute('Viewlet.focusSelector', uid, '#ActivityBar')
  await expect(activityBar).toBeFocused()
  await Command.execute('ActivityBar.handleFocus')
  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright does not type this fixture call
  await Command.execute('ActivityBar.focus')
  const activityBarItemExplorer = Locator('.ActivityBarItem[title="Explorer"]')
  await expect(activityBarItemExplorer).toHaveClass('FocusOutline')

  // act
  await KeyBoard.press('End')

  // assert
  const activityBarItemSettings = Locator('.ActivityBarItem[title="Settings"]')
  await expect(activityBarItemSettings).toHaveClass('FocusOutline')

  // act
  await KeyBoard.press('Space')

  // assert
  const menu = Locator('#Menu-0')
  await expect(menu).toBeFocused()
}
