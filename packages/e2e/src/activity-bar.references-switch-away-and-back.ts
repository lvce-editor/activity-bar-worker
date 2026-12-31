import type { Test } from '@lvce-editor/test-with-playwright'

// WebKit coverage is pending for this activity bar interaction.
export const skip = ['webkit']

export const name = 'activity-bar.references-switch-away-and-back'

export const test: Test = async ({ ActivityBar, Command, Editor, expect, Extension, FileSystem, Locator, Main }) => {
  await ActivityBar.resize({
    height: 432,
    width: 48,
    x: 0,
    y: 0,
  })
  const url = import.meta.resolve('../fixtures/sample.reference-provider-basic')
  await using _extension = await Extension.addWebExtension(url)
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(`${tmpDir}/test.xyz`, 'const value = 1\n')
  await Main.openUri(`${tmpDir}/test.xyz`)
  await Editor.setCursor(0, 6)
  await Editor.findAllReferences()
  const references = Locator('.ActivityBarItem[title="References"]')
  const search = Locator('.ActivityBarItem[title="Search"]')
  const sideBarTitle = Locator('.SideBarTitleAreaTitle')
  const locations = Locator('.Locations')

  await Command.execute('ActivityBar.handleClickIndex', 0, 1, 0, 0)

  await expect(search).toHaveAttribute('aria-selected', 'true')
  await expect(references).toBeVisible()
  await expect(references).toHaveAttribute('aria-selected', 'false')
  await expect(references).toHaveClass('IconReferences')

  await Command.execute('ActivityBar.handleClickIndex', 0, 5, 0, 0)

  await expect(references).toHaveAttribute('aria-selected', 'true')
  await expect(sideBarTitle).toHaveText('References')
  await expect(locations).toBeVisible()
}
