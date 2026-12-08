import { AriaRoles } from '@lvce-editor/constants'
import { type VirtualDomNode, mergeClassNames, VirtualDomElements } from '@lvce-editor/virtual-dom-worker'
import type { ActivityBarItem } from '../ActivityBarItem/ActivityBarItem.ts'
import type { DropIndicator } from '../DropIndicator/DropIndicator.ts'
import * as ActivityBarItemFlags from '../ActivityBarItemFlags/ActivityBarItemFlags.ts'
import * as ClassNames from '../ClassNames/ClassNames.ts'
import * as DomEventListenerFunctions from '../DomEventListenerFunctions/DomEventListenerFunctions.ts'
import * as DropIndicatorPosition from '../DropIndicatorPosition/DropIndicatorPosition.ts'
import { getActivityBarItemHasPopup } from '../GetActivityBarItemHasPopup/GetActivityBarItemHasPopup.ts'
import { getActivityBarItemInProgressDom } from '../GetActivityBarItemInProgressDom/GetActivityBarItemInProgressDom.ts'
import { getActivityBarItemWithBadgeDom } from '../GetActivityBarItemWithBadgeDom/GetActivityBarItemWithBadgeDom.ts'
import { getAriaSelected } from '../GetAriaSelected/GetAriaSelected.ts'
import { getClassName } from '../GetClassName/GetClassName.ts'
import { getIconClass } from '../GetIconClass/GetIconClass.ts'
import * as GetIconVirtualDom from '../GetIconVirtualDom/GetIconVirtualDom.ts'

const getDropIndicatorClassName = (dropIndicator: DropIndicator | undefined, id: string): string => {
  if (!dropIndicator || dropIndicator.id !== id) {
    return ''
  }
  return dropIndicator.position === DropIndicatorPosition.Before ? ClassNames.ActivityBarItemDropBefore : ClassNames.ActivityBarItemDropAfter
}

interface ItemDragOptions {
  readonly draggable?: boolean
  readonly dropIndicator?: DropIndicator | undefined
}

export const getActivityBarItemVirtualDom = (
  item: ActivityBarItem,
  { draggable = false, dropIndicator }: ItemDragOptions = {},
): readonly VirtualDomNode[] => {
  const { badgeText, flags, icon, id, title } = item
  const ariaHasPopup = getActivityBarItemHasPopup(item) || undefined
  const isTab = flags & ActivityBarItemFlags.Tab
  const isSelected = flags & ActivityBarItemFlags.Selected
  const isFocused = flags & ActivityBarItemFlags.Focused
  const isProgress = flags & ActivityBarItemFlags.Progress
  const role = isTab ? AriaRoles.Tab : AriaRoles.Button
  const ariaSelected = getAriaSelected(isTab, isSelected)
  const marginTop = flags & ActivityBarItemFlags.MarginTop
  const className = getClassName(isFocused, marginTop, isSelected)
  let dom: readonly VirtualDomNode[]
  if (isSelected && !badgeText) {
    dom = [
      {
        ariaHasPopup,
        ariaSelected,
        childCount: 1,
        className,
        name: id,
        role,
        title,
        type: VirtualDomElements.Div,
      },
      {
        ...GetIconVirtualDom.getIconVirtualDom(icon, VirtualDomElements.Div, item.customIconClass),
        name: id,
      },
    ]
  } else if (isProgress) {
    dom = getActivityBarItemInProgressDom(item)
  } else if (badgeText) {
    dom = getActivityBarItemWithBadgeDom(item)
  } else {
    dom = [
      {
        ariaHasPopup,
        ariaSelected,
        childCount: 0,
        className: mergeClassNames(className, getIconClass(item, 'Icon')),
        name: id,
        role,
        title,
        type: VirtualDomElements.Div,
      },
    ]
  }
  const [root, ...children] = dom
  return [
    {
      ...root,
      ...(draggable && { draggable: true }),
      ...(draggable && {
        onDragEnd: DomEventListenerFunctions.HandleDragEnd,
        onDragStart: DomEventListenerFunctions.HandleDragStart,
      }),
      className: mergeClassNames(root.className, getDropIndicatorClassName(dropIndicator, id)),
    },
    ...children,
  ]
}
