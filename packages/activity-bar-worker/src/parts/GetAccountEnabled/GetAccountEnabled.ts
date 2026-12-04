import { RendererWorker } from '@lvce-editor/rpc-registry'

export const getAccountEnabled = async (defaultValue: boolean): Promise<boolean> => {
  try {
    const value = await RendererWorker.getPreference('activityBar.accountEnabled')
    return typeof value === 'boolean' ? value : defaultValue
  } catch {
    return defaultValue
  }
}
