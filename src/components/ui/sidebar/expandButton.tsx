import { cn } from '@/lib/utils'

import { Icons } from '@/components/ui/icons'
import { useMenu } from '@/contexts/menu'

const ExpandButton = () => {
  const { isSidebarCollapse, handleCollapseSidebar } = useMenu()

  return (
    <button
      onClick={handleCollapseSidebar}
      className='hidden lg:flex items-center justify-center  relative cursor-pointer text-main transition-all duration-200 ease-in-out w-6 h-6 rounded-sm bg-greyscale-0 flex-none shadow-1'
    >
      <div className={cn('transition-all ease-in-out duration-150', [isSidebarCollapse ? 'rotate-180' : 'rotate-0'])}>
        <Icons.ArrowLeft className='w-4 h-4' />
      </div>
    </button>
  )
}

export default ExpandButton
