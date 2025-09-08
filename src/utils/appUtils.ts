/**
 * Utility functions for determining current application context
 */

export type AppType = 'core' | 'portal'

/**
 * Determines the current application type based on pathname
 * @param pathname - Current pathname from router
 * @returns 'portal' if path starts with /portal, otherwise 'core'
 */
export const getCurrentApp = (pathname: string | null): AppType => {
  if (pathname && pathname.startsWith('/portal')) {
    return 'portal'
  }
  return 'core'
}

/**
 * Checks if current path is portal application
 * @param pathname - Current pathname from router
 * @returns true if portal app, false if core app
 */
export const isPortalApp = (pathname: string | null): boolean => {
  return getCurrentApp(pathname) === 'portal'
}

/**
 * Checks if current path is core application
 * @param pathname - Current pathname from router
 * @returns true if core app, false if portal app
 */
export const isCoreApp = (pathname: string | null): boolean => {
  return getCurrentApp(pathname) === 'core'
}

/**
 * Gets the base URL for the current application
 * @param appType - Application type
 * @returns Base URL string
 */
export const getAppBaseUrl = (appType: AppType): string => {
  return appType === 'portal' ? '/portal' : '/'
}
