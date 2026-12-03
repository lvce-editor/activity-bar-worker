export const getUserState = (userInfo: unknown): unknown => {
  if (!userInfo || typeof userInfo !== 'object' || !('userState' in userInfo)) {
    return undefined
  }
  return userInfo.userState
}
