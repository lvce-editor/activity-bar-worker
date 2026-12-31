import type { Test } from '@lvce-editor/test-with-playwright'

const trailingSlashPattern = /\/$/

export const name = 'activity-bar.source-control-badge-updates-on-save'

export const test: Test = async ({ ActivityBar, Command, Editor, expect, Extension, FileSystem, Locator, Main, SourceControl, Workspace }) => {
  const extensionUri = new URL('../fixtures/sample.source-control-save-badge', import.meta.url).href.replace(trailingSlashPattern, '')
  await using _extension = await Extension.addWebExtension(extensionUri)
  const tmpDir = await FileSystem.getTmpDir()
  const uri = `${tmpDir}/settings.json`
  await FileSystem.writeFile(uri, '{}')
  await Workspace.setUri(tmpDir)

  await Extension.enableWorkspace('sample.source-control-save-badge')
  await ActivityBar.handleExtensionsChanged()
  const activationResult = await Command.execute<{ readonly error?: Error }>('ExtensionManagement.activateByEvent', 'onSourceControl:memfs', '', 0)
  if (activationResult.error) {
    throw activationResult.error
  }
  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright does not type this fixture call
  await Command.execute('Layout.handleExtensionsChanged')
  await SourceControl.show()

  const sourceControlItem = Locator('.ActivityBarItem[title="Source Control"]')
  const sourceControlBadge = sourceControlItem.locator('.ActivityBarItemBadge')
  await expect(sourceControlBadge).toHaveText('1')

  await Main.openUri(uri)
  await Editor.setCursor(0, 1)
  await Editor.type(' ')
  await Command.executeExtensionCommand('sourceControlSaveBadge.clear')
  await Main.save()

  await expect(sourceControlBadge).toHaveCount(0)
  const badgeCounts = await Command.execute<Readonly<Record<string, number>>>('Layout.getBadgeCounts')
  if (badgeCounts['Source Control'] !== 0) {
    throw new Error(`Expected source control badge count to be 0, got ${badgeCounts['Source Control']}`)
  }
}
