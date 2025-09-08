'use client'

import { useRouter } from 'next/router'
import { cn } from '@/lib/utils'

import { RouteSubmenu } from '@/interfaces/route'
import { useNavigation } from '@/contexts/navigation'
import { useMenu } from '@/contexts/menu'

import SidebarItem from './sidebarItem'
import { Icons } from '../icons'

const SidebarCollapse = ({
  id,
  icon,
  title,
  menu,
  submenus,
  onClick,
  isVirtual,
}: {
  id: number
  icon: React.ReactElement
  title: string
  menu?: string
  submenus: RouteSubmenu[]
  onClick: () => void
  isVirtual?: boolean
}) => {
  const { activeSubRoute, activeRoute } = useNavigation()
  const { activeCollapseRoute } = useMenu()
  const router = useRouter()

  const isOpen = activeCollapseRoute?.id === id

  // Handle click for collapsible items
  const handleClick = () => {
    // If it's a virtual route and there are submenus, navigate to first submenu
    if (isVirtual && submenus.length > 0) {
      router.push(submenus[0].link)
    } else {
      // Normal collapse behavior
      onClick()
    }
  }

  return (
    <div className='flex flex-col gap-2'>
      <SidebarItem
        icon={icon}
        title={title}
        menu={menu}
        active={activeRoute?.id === id || activeCollapseRoute?.id === id}
        onClick={handleClick}
        isOpen={isOpen}
      />
      <div
        className={cn(`flex flex-col gap-2 overflow-hidden transition-all duration-200 ease-in-out`, [
          isOpen ? '!max-h-screen' : '!max-h-0',
        ])}
      >
        {submenus.map((submenu: RouteSubmenu) => {
          // Handle virtual routes by modifying the onClick behavior
          const handleSubmenuClick = () => {
            if (submenu.isVirtual && submenu.submenus && submenu.submenus.length > 0) {
              // For virtual submenu routes, navigate to first child
              router.push(submenu.submenus[0].link)
            }
          }

          return (
            <SidebarItem
              key={submenu.id}
              icon={submenu.icon}
              title={submenu.title}
              link={submenu.isVirtual ? undefined : submenu.link}
              active={activeSubRoute?.id === submenu.id}
              onClick={submenu.isVirtual ? handleSubmenuClick : undefined}
              showDropdownArrow={false}
            />
          )
        })}
      </div>
    </div>
  )
}

export default SidebarCollapse
