import { ExtensionManagementWorker } from '@lvce-editor/rpc-registry'

export interface ContributedView {
  readonly icon: string
  readonly id: string
  readonly placement?: 'any' | 'customLayout'
  readonly preferredLocation?: 'preview' | 'sideBar'
  readonly title: string
  readonly type?: string
}

export const getContributedViews = async (platform: number): Promise<readonly ContributedView[]> => {
  try {
    const views = await ExtensionManagementWorker.invoke('Extensions.getViews', '', platform)
    if (!Array.isArray(views)) {
      return []
    }
    // Views that can only live in a custom layout must not get an activity bar item.
    return views.filter((view): view is ContributedView => view?.type !== 'preview' && view?.placement !== 'customLayout')
  } catch {
    return []
  }
}
