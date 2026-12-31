import type { Test } from '@lvce-editor/test-with-playwright'

const maskSizeRegex = /^24px(?: auto)?$/

const hashString = (value: string): string => {
  let hash = 2_166_136_261
  for (const character of value) {
    hash ^= character.codePointAt(0) || 0
    hash = Math.imul(hash, 16_777_619)
  }
  return (hash >>> 0).toString(36)
}

const toExtensionBaseUrl = (uri: string): string => {
  const url = new URL(uri, import.meta.url)
  if (url.protocol === 'file:') {
    return `${location.origin}/remote/${url.href.slice('file://'.length)}/`
  }
  return url.href.endsWith('/') ? url.href : `${url.href}/`
}

export const name = 'z-activity-bar.custom-view-icon.missing-image'

export const test: Test = async ({ ActivityBar, expect, Extension, Locator }) => {
  const uri = import.meta.resolve('../fixtures/sample.custom-view-icon-missing-image')
  await using _extension = await Extension.addWebExtension(uri)
  await ActivityBar.handleExtensionsChanged()
  await ActivityBar.resize({ height: 1000, width: 48, x: 0, y: 0 })
  const iconUrl = new URL('icons/missing.png', toExtensionBaseUrl(uri)).href
  const hashInput = `test.views.customIconMissingImage\n${iconUrl}`
  const customIconClass = `MaskIconCustomView${hashString(hashInput)}`
  const item = Locator('.ActivityBarItem[title="Custom Missing Image Icon"]')

  await expect(item).toBeVisible()
  await expect(item).toHaveAttribute('role', 'tab')
  await expect(item).toHaveClass(customIconClass)
  await expect(item).toHaveCSS('width', '48px')
  await expect(item).toHaveCSS('height', '48px')
  await expect(item).toHaveCSS('mask-image', `url("${iconUrl}")`)
  await expect(item).toHaveCSS('mask-size', maskSizeRegex as unknown as string)
  await expect(item).toHaveCSS('mask-repeat', 'no-repeat')
  await expect(item).toHaveCSS('mask-position', '50% 50%')
}
