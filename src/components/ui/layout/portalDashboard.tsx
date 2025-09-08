'use client'

import { NavigationProvider } from '@/contexts/navigation'
import { cn } from '@/lib/utils'

import { MenuProvider } from '@/contexts/menu'

import Navbar from '../navbar/navbar'
import Sidebar from '../sidebarPortal/sidebar'

const PortalDashboard = ({ children }: { children: any }) => {
  return (
    <NavigationProvider>
      <MenuProvider>
        <div className='flex relative min-h-screen overflow-hidden w-full bg-greyscale-2'>
          <Sidebar />
          <div className='w-full h-full overflow-hidden relative bg-greyscale-0.5'>
            <Navbar />
            <main className={cn('w-full relative h-screen overflow-auto no-scrollbar pt-[88px] px-6 pb-6')}>
              {children}
            </main>
          </div>
        </div>
      </MenuProvider>
    </NavigationProvider>
  )
}

export default PortalDashboard
