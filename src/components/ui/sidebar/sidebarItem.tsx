import Link from 'next/link'
import { cn } from '@/lib/utils'
import { usePathname } from 'next/navigation'

import { useMenu } from '@/contexts/menu'
import { Icons } from '../icons'

const SidebarItem = ({
  icon,
  title,
  link,
  menu,
  active,
  className = '',
  onClick,
  isOpen = false,
  showDropdownArrow = true,
}: {
  title: string
  icon?: React.ReactElement
  link?: string
  menu?: string
  active: boolean
  className?: string
  onClick?: () => void
  isOpen?: boolean
  showDropdownArrow?: boolean
}) => {
  const { isSidebarCollapse } = useMenu()
  const pathname = usePathname()

  const content = (
    <div className={cn('flex items-center gap-3', !icon && !isSidebarCollapse && 'pl-9')}>
      {icon ?? !isSidebarCollapse ? icon : <Icons.Dot />}
      <div className={cn('', [isSidebarCollapse && 'hidden'])}>{title}</div>
    </div>
  )

  const dropdownIcon = showDropdownArrow && (
    <div className={cn('transition-all ease-in-out', [isSidebarCollapse && 'hidden', isOpen && 'rotate-180'])}>
      <Icons.ChevronDown className='size-4' />
    </div>
  )

  if (link) {
    return (
      <>
        {menu && (
          <div className={cn('plabs-body-medium-14 text-greyscale-8 px-4 py-2', isSidebarCollapse && 'text-center')}>
            {isSidebarCollapse ? (pathname === '/' ? '' : '-') : menu}
          </div>
        )}
        <Link
          href={link}
          className={cn(
            'flex items-center px-4 py-2 rounded-lg plabs-body-medium-14 text-greyscale-8 text-start hover:bg-greyscale-0 hover:text-main hover:shadow-1',
            active && 'bg-greyscale-0 text-brand hover:text-brand shadow-1 !plabs-body-bold-14',
            isSidebarCollapse ? 'justify-center' : 'pl-3 pr-1.5',
            className,
          )}
        >
          {content}
        </Link>
      </>
    )
  }

  return (
    <>
      {menu && (
        <div className={cn('plabs-body-medium-14 text-greyscale-8', isSidebarCollapse && 'text-center')}>
          {isSidebarCollapse ? (pathname === '/' ? '' : '-') : menu}
        </div>
      )}
      <button
        onClick={onClick}
        className={cn(
          'flex items-center px-4 py-2 rounded-lg plabs-body-medium-14 text-greyscale-8 cursor-pointer hover:bg-greyscale-0 hover:text-main hover:shadow-1',
          active && 'bg-greyscale-0 text-brand hover:text-brand shadow-1 !plabs-body-bold-14',
          !isSidebarCollapse && 'pl-3 pr-1.5',
          className,
        )}
      >
        <div
          className={cn('flex items-center w-full gap-1.5 h-full text-start', [
            !isSidebarCollapse ? 'justify-between' : 'justify-center',
          ])}
        >
          {content}
          {dropdownIcon}
        </div>
      </button>
    </>
  )
}

export default SidebarItem
