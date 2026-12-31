import type { Test } from '@lvce-editor/test-with-playwright'

// WebKit coverage is pending for this activity bar interaction.
export const skip = ['webkit']

export const name = 'activity-bar.references-not-duplicated'

export const test: Test = async ({ ActivityBar, Editor, expect, Extension, FileSystem, Locator, Main }) => {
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
  await Editor.findAllReferences()

  const references = Locator('.ActivityBarItem[title="References"]')
  await expect(references).toHaveCount(1)
  await expect(references).toBeVisible()
  await expect(references).toHaveAttribute('aria-selected', 'true')
}
