import { expect, test } from '@jest/globals'
import * as DropIndicatorPosition from '../src/parts/DropIndicatorPosition/DropIndicatorPosition.ts'
import { getActivityBarVirtualDom } from '../src/parts/GetActivityBarVirtualDom/GetActivityBarVirtualDom.ts'

test('renders activity bar drag listeners and draggable items', () => {
  const [root, item] = getActivityBarVirtualDom([{ flags: 9, id: 'Explorer', title: 'Explorer' } as any], {
    dragAndDropEnabled: true,
    dropIndicator: { id: 'Explorer', position: DropIndicatorPosition.Before as DropIndicatorPosition.Position },
  })

  expect(root).toMatchObject({ onDragLeave: 6, onDragOver: 5, onDrop: 7 })
  expect(item).toMatchObject({ draggable: true })
})

test('uses the default drag and drop state', () => {
  const [root] = getActivityBarVirtualDom([])

  expect(root.onDragOver).toBe(5)
})
