import { ViewletCommand } from '@lvce-editor/constants'
import { RendererProcess } from '@lvce-editor/rpc-registry'
import * as ActivityBarStates from '../ActivityBarStates/ActivityBarStates.ts'
import * as ApplyRender from '../ApplyRender/ApplyRender.ts'
import * as Diff2 from '../Diff2/Diff2.ts'

const renderDirect = async (uid: number, commands: readonly any[]): Promise<readonly any[]> => {
  const rendererWorkerCommands = commands.filter((command) => command[0] === ViewletCommand.SetFocusContext)
  const rendererProcessCommands = commands.filter((command) => command[0] !== ViewletCommand.SetFocusContext)
  if (rendererProcessCommands.length === 0) {
    return rendererWorkerCommands
  }
  const transactionId = await RendererProcess.invoke('Viewlet.queueCommands', uid, rendererProcessCommands)
  return [...rendererWorkerCommands, ['Viewlet.commitPending', uid, transactionId]]
}

export const render2 = (uid: number, diffResult: readonly number[]): readonly any[] | Promise<readonly any[]> => {
  // State may change between the diff2 and render2 RPCs, for example when a
  // focus event arrives directly from the renderer process. Render every
  // pending change, because newState is committed as rendered below.
  const pendingDiffs = [...new Set([...diffResult, ...Diff2.diff2(uid)])]
  const { newState, oldState } = ActivityBarStates.get(uid)
  ActivityBarStates.set(uid, newState, newState)
  const commands = ApplyRender.applyRender(oldState, newState, pendingDiffs)
  if (!RendererProcess.isConnected()) {
    return commands
  }
  return renderDirect(uid, commands)
}
