export const getUserName = (userInfo: unknown): string => {
  if (!userInfo || typeof userInfo !== 'object' || !('userName' in userInfo) || typeof userInfo.userName !== 'string') {
    return ''
  }
  return userInfo.userName
}
