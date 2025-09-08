'use client'

import { Route } from '@/interfaces/route'
import { createContext, useContext, useMemo, useState } from 'react'

interface IMenu {
  activeCollapseRoute?: Route
  isSidebarCollapse: boolean
  isMobileMenuOpen: boolean
  handleCollapseRoute: (route: Route) => void
  handleCollapseSidebar: () => void
  handleMobileMenu: (menu: boolean) => void
}

export const MenuContext = createContext<IMenu>({
  activeCollapseRoute: undefined,
  isSidebarCollapse: false,
  isMobileMenuOpen: false,
  handleCollapseRoute: () => {},
  handleCollapseSidebar: () => {},
  handleMobileMenu: () => {},
})

export function useMenu() {
  return useContext(MenuContext)
}

export const MenuProvider = ({ children }: { children: React.ReactNode }) => {
  const [activeCollapseRoute, setActiveCollapseRoute] = useState<Route | undefined>()
  const [isSidebarCollapse, setIsSidebarCollapse] = useState<boolean>(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false)

  const handleCollapseRoute = (route: Route) => {
    if (activeCollapseRoute?.id === route.id) {
      setActiveCollapseRoute(undefined)
    } else {
      setActiveCollapseRoute(route)
    }
  }

  const handleCollapseSidebar = () => {
    setIsSidebarCollapse((prevValue) => !prevValue)
  }

  const handleMobileMenu = (menu: boolean) => {
    setIsMobileMenuOpen(menu)
  }

  const values = useMemo(() => {
    return {
      activeCollapseRoute,
      isSidebarCollapse,
      isMobileMenuOpen,
      handleCollapseRoute,
      handleCollapseSidebar,
      handleMobileMenu,
    }
  }, [
    activeCollapseRoute,
    isSidebarCollapse,
    isMobileMenuOpen,
    handleCollapseRoute,
    handleCollapseSidebar,
    handleMobileMenu,
  ])

  return <MenuContext.Provider value={values}>{children}</MenuContext.Provider>
}
