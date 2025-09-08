import Link from 'next/link'
import Image from 'next/image'
import { cn } from '@/lib/utils'

import Logo from '@/assets/logo.svg'
import { Route } from '@/interfaces/route'
import { useNavigation } from '@/contexts/navigation'
import { useMenu } from '@/contexts/menu'

import { Icons } from '../icons'
import SidebarCollapse from './sidebarCollapse'
import SidebarItem from './sidebarItem'
import ExpandButton from './expandButton'
import Logout from './logout'

const Sidebar = () => {
  const { activeRoute, routes } = useNavigation()
  const { isSidebarCollapse, isMobileMenuOpen, handleCollapseRoute, handleMobileMenu } = useMenu()

  return (
    <div
      className={cn(
        'fixed flex-none z-[21] bg-greyscale-2 top-0 left-0 bottom-0  right-0 max-h-screen lg:relative transition-all duration-200 ease-in-out no-scrollbar ',
        [isSidebarCollapse ? 'lg:w-[80px]' : 'lg:w-[276px]', isMobileMenuOpen ? 'w-full sm:w-1/2' : 'w-0'],
      )}
    >
      <div
        className={cn(
          'items-center p-6 hidden lg:flex',
          isSidebarCollapse ? 'justify-center' : 'justify-between gap-6',
        )}
      >
        {!isSidebarCollapse && (
          <Link href='/'>
            <Image
              src={Logo}
              alt='logo'
              className={cn(
                'w-auto h-[45px] object-contain transition-all duration-200 ease-in-out',
                isSidebarCollapse ? 'w-0' : 'w-full',
              )}
            />
          </Link>
        )}
        <ExpandButton />
      </div>
      <div className='px-6 mb-6'>
        <div className='h-[1px] w-full bg-greyscale-3'></div>
      </div>
      <div
        className={cn(
          'lg:hidden w-full px-3 py-8 text-greyscale-10 justify-center',
          isMobileMenuOpen ? 'flex' : 'hidden',
        )}
      >
        <Link href='/' className='flex-1'>
          <Image
            src={Logo}
            alt='logo'
            className={cn(
              'w-auto h-[24px] object-contain transition-all duration-200 ease-in-out',
              isSidebarCollapse ? 'w-0' : 'w-full',
            )}
          />
        </Link>
        <button onClick={() => handleMobileMenu(false)} className='max-w-max'>
          <Icons.X />
        </button>
      </div>
      <div className='flex flex-1 flex-col gap-4 w-full h-[calc(100%-223px)] overflow-hidden'>
        <div className='flex flex-1 flex-col gap-2 overflow-auto no-scrollbar px-4'>
          {routes
            ?.filter((route: Route) => route.isShow !== false)
            .map((route: Route) => {
              if (route.isCollapse) {
                return (
                  <SidebarCollapse
                    key={route.id}
                    id={route.id}
                    icon={route.icon}
                    title={route.title}
                    menu={route.menu}
                    submenus={route.submenus}
                    onClick={() => handleCollapseRoute(route)}
                    isVirtual={route.isVirtual}
                  />
                )
              }

              return (
                <SidebarItem
                  key={route.id}
                  icon={route.icon}
                  title={route.title}
                  menu={route.menu}
                  link={route.link}
                  active={activeRoute?.id === route.id}
                />
              )
            })}
        </div>
      </div>
      <Logout />
    </div>
  )
}

export default Sidebar
