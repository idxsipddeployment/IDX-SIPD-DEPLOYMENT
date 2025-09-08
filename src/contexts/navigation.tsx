'use client'

import { createContext, useContext, useMemo } from 'react'
import { usePathname } from 'next/navigation'
import Head from 'next/head'
import { Route, RouteSubmenu } from '../interfaces/route'
import { portalRoutes } from '@/config/routes-portal'
import { getCurrentApp } from '@/utils/appUtils'
import { routes } from '@/config/routes'

export interface Breadcrumb {
  icon?: any
  title?: string
  link?: string
  active?: boolean
}

interface INavigation {
  routes?: Route[]
  activeRoute?: Route
  activeSubRoute?: RouteSubmenu
  breadcrumbs: Breadcrumb[]
}

export const NavigationContext = createContext<INavigation>({
  routes: [],
  activeRoute: undefined,
  activeSubRoute: undefined,
  breadcrumbs: [],
})

export function useNavigation() {
  return useContext(NavigationContext)
}

export const NavigationProvider = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname()

  // Determine current application and load appropriate routes
  const currentApp = useMemo(() => getCurrentApp(pathname), [pathname])

  const memoizedRoutes = useMemo(() => {
    return currentApp === 'portal' ? portalRoutes : routes
  }, [currentApp])

  const activeRoute = useMemo(() => {
    if (!pathname) return undefined

    const splittedPathname = pathname.split('/')

    if (pathname === '/') {
      return memoizedRoutes.find((route) => route.mainPath === '/')
    }

    // For portal routes, we need to handle /portal paths differently
    if (currentApp === 'portal') {
      // For portal routes like /portal/auth/login, find route that matches portal path structure
      if (splittedPathname.length >= 2 && splittedPathname[1] === 'portal') {
        if (splittedPathname.length === 2) {
          // /portal - return portal dashboard
          return memoizedRoutes.find((route) => route.mainPath === 'portal')
        } else {
          // /portal/something - find matching route
          const portalSubPath = splittedPathname.slice(1).join('/')
          return memoizedRoutes.find(
            (route) => route.mainPath === portalSubPath || route.mainPath === splittedPathname[2],
          )
        }
      }
    }

    return memoizedRoutes.find((route) => splittedPathname[1] === route.mainPath)
  }, [pathname, memoizedRoutes, currentApp])

  const activeSubRoute = useMemo(() => {
    if (!activeRoute || !pathname || activeRoute.submenus.length === 0) return undefined

    // First check immediate submenus
    for (const submenu of activeRoute.submenus) {
      // Exact match first
      if (pathname === submenu.link) return submenu

      // Check if current path starts with submenu link (for nested routes like /billing/invoices/123)
      if (pathname.startsWith(submenu.link + '/')) return submenu
    }

    return undefined
  }, [activeRoute, pathname])

  // Find nested submenu separately for breadcrumb handling
  const activeNestedSubmenu = useMemo(() => {
    if (!activeRoute || !pathname || activeRoute.submenus.length === 0) return undefined

    for (const submenu of activeRoute.submenus) {
      if (submenu.submenus && submenu.submenus.length > 0) {
        for (const nestedSubmenu of submenu.submenus) {
          if (pathname === nestedSubmenu.link || pathname.startsWith(nestedSubmenu.link + '/')) {
            return {
              parentSubmenu: submenu,
              nestedSubmenu: nestedSubmenu,
            }
          }
        }
      }
    }

    return undefined
  }, [activeRoute, pathname])

  // Find matching route template by comparing path pattern
  const findMatchingRoute = (routes: any[], currentPath: string): any => {
    for (const route of routes) {
      // Check for exact match
      if (route.link === currentPath) {
        return route
      }

      // Check for dynamic route match (replace [id] with actual ID)
      const routePattern = route.link.replace(/\[[\w]+\]/g, '\\d+')
      const regex = new RegExp(`^${routePattern}$`)
      if (regex.test(currentPath)) {
        return route
      }

      // Search recursively in submenus
      if (route.submenus && route.submenus.length > 0) {
        const found = findMatchingRoute(route.submenus, currentPath)
        if (found) return found
      }
    }
    return null
  }

  // Get all matching routes in hierarchy for current path
  const getRouteHierarchy = (currentPath: string): any[] => {
    const hierarchy: any[] = []
    const pathSegments = currentPath.split('/').filter((segment) => segment !== '')
    let tempPath = ''

    // Build hierarchy step by step
    for (let i = 0; i < pathSegments.length; i++) {
      tempPath += `/${pathSegments[i]}`
      const matchedRoute = findMatchingRoute(memoizedRoutes, tempPath)

      if (matchedRoute) {
        hierarchy.push({
          ...matchedRoute,
          actualPath: tempPath,
          params: extractParams(matchedRoute.link, tempPath),
        })
      }
    }

    return hierarchy
  }

  // Extract parameters from dynamic routes
  const extractParams = (template: string, actualPath: string): Record<string, string> => {
    const templateParts = template.split('/')
    const actualParts = actualPath.split('/')
    const params: Record<string, string> = {}

    for (let i = 0; i < templateParts.length; i++) {
      const templatePart = templateParts[i]
      const actualPart = actualParts[i]

      if (templatePart?.startsWith('[') && templatePart?.endsWith(']')) {
        const paramName = templatePart.slice(1, -1)
        params[paramName] = actualPart
      }
    }

    return params
  }

  // Generate dynamic title (without ID for cleaner breadcrumbs)
  const generateTitleWithId = (baseTitle: string, params: Record<string, string>): string => {
    return baseTitle
  }

  const breadcrumbs = useMemo(() => {
    const breadcrumbs: Breadcrumb[] = []

    if (!activeRoute || !pathname) return breadcrumbs

    // Get the route hierarchy for the current path
    const hierarchy = getRouteHierarchy(pathname)

    // Always add main route first
    breadcrumbs.push({
      icon: activeRoute.icon,
      title: activeRoute.title,
      link: activeRoute.link,
      active: false,
    })

    // Add only the routes that exist in our configuration
    hierarchy.forEach((routeItem, index) => {
      // Skip main route as it's already added
      if (index === 0 && routeItem.actualPath === activeRoute.link) return

      const title = generateTitleWithId(routeItem.title, routeItem.params)

      breadcrumbs.push({
        title,
        link: routeItem.isVirtual ? '#' : routeItem.actualPath, // Virtual routes don't have real links
        active: false,
      })
    })

    // Mark the last breadcrumb as active
    if (breadcrumbs.length > 0) {
      breadcrumbs[breadcrumbs.length - 1].active = true
    }

    return breadcrumbs
  }, [activeRoute, pathname])

  const values = useMemo(() => {
    return {
      routes: memoizedRoutes,
      activeRoute,
      activeSubRoute,
      breadcrumbs,
    }
  }, [memoizedRoutes, activeRoute, activeSubRoute, breadcrumbs])

  const isOnMainPath = activeRoute && (pathname === activeRoute.link || pathname === `/${activeRoute.mainPath}`)

  const pageTitle = isOnMainPath
    ? activeNestedSubmenu?.nestedSubmenu?.title ?? activeSubRoute?.title ?? activeRoute?.title ?? ''
    : `${process.env.NEXT_PUBLIC_APP_NAME ?? ''} - ${
        activeNestedSubmenu?.nestedSubmenu?.title ?? activeSubRoute?.title ?? activeRoute?.title ?? ''
      }`

  return (
    <NavigationContext.Provider value={values}>
      <Head>
        <title>{pageTitle}</title>
      </Head>
      {children}
    </NavigationContext.Provider>
  )
}
