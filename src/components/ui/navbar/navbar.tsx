import { cn } from '@/lib/utils'

import { useMenu } from '@/contexts/menu'
import { Icons } from '../icons'
import Notification from './notification'
import Time from './time'
import PageBreadcrumb from './pageBreadcrumb'

const Navbar = () => {
  const { handleMobileMenu } = useMenu()

  return (
    <header className={cn('absolute top-0 w-full py-6  bg-greyscale-0.5 z-20 items-center justify-between flex')}>
      <div className='flex items-center justify-between h-full w-full px-2 bg-greyscale-0.5'>
        <div className='w-full px-4 flex items-center justify-between h-full'>
          <div className='flex items-center gap-4'>
            <div className='flex items-center px-2 py-1 rounded-md lg:hidden'>
              <button onClick={() => handleMobileMenu(true)} type='button' className='block lg:hidden mx-auto'>
                <Icons.Menu />
              </button>
            </div>
          </div>
          <div className='flex-1 hidden lg:flex'>
            <PageBreadcrumb />
          </div>
          <div className='flex items-center gap-3'>
            {/* <Notification /> */}
            <Time />
          </div>
        </div>
      </div>
    </header>
  )
}

export default Navbar
