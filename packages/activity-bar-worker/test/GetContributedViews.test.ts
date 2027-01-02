import { expect, test } from '@jest/globals'
import { ExtensionManagementWorker } from '@lvce-editor/rpc-registry'
import { getContributedViews } from '../src/parts/GetContributedViews/GetContributedViews.ts'

const contributedViews = [
  {
    icon: '',
    id: 'builtin.media-preview',
    title: 'Media Preview',
    type: 'preview',
  },
  {
    icon: 'symbol-beaker',
    id: 'sample.views.testing',
    title: 'Testing',
  },
]

test('getContributedViews excludes document preview views', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.getViews'() {
      return contributedViews
    },
  })

  await expect(getContributedViews(7)).resolves.toStrictEqual([
    {
      icon: 'symbol-beaker',
      id: 'sample.views.testing',
      title: 'Testing',
    },
  ])
  expect(mockRpc.invocations).toStrictEqual([['Extensions.getViews', '', 7]])
})

test('getContributedViews excludes views that only live in a custom layout', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.getViews'() {
      return [
        {
          icon: 'media/board.svg',
          id: 'boards.views.board',
          placement: 'customLayout',
          title: 'Boards',
        },
        {
          icon: 'symbol-beaker',
          id: 'sample.views.testing',
          placement: 'any',
          title: 'Testing',
        },
      ]
    },
  })

  await expect(getContributedViews(7)).resolves.toStrictEqual([
    {
      icon: 'symbol-beaker',
      id: 'sample.views.testing',
      placement: 'any',
      title: 'Testing',
    },
  ])
  expect(mockRpc.invocations).toStrictEqual([['Extensions.getViews', '', 7]])
})

test('getContributedViews handles invalid results', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.getViews'() {
      return undefined
    },
  })

  await expect(getContributedViews(0)).resolves.toStrictEqual([])
  expect(mockRpc.invocations).toStrictEqual([['Extensions.getViews', '', 0]])
})
