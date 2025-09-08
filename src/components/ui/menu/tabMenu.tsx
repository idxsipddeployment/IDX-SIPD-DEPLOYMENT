import { MANUAL_BOOK_MENUS } from '@/CONSTANT/DATA/MANUAL_BOOK'
import { Icons } from '../icons'
import Link from 'next/link'
import { useMemo } from 'react'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

interface TabMenuProps {
  menus: { title: string; link: string }[]
}

const TabMenu = ({ menus = MANUAL_BOOK_MENUS }: TabMenuProps) => {
  const pathname = usePathname()

  const currentMenu = useMemo(() => {
    return menus.map((menu) => {
      return {
        ...menu,
        isActive: pathname === menu.link,
      }
    })
  }, [menus])

  return (
    <div className='flex items-center'>
      {currentMenu.map((menu) => (
        <Link
          href={menu.link}
          key={menu.title}
          className={cn(
            'plabs-title-medium-12 text-greyscale-8 bg-greyscale-2 border border-greyscale-4 p-2 rounded-t-md',
            menu.isActive && 'bg-brand border-brand text-greyscale-0',
          )}
        >
          {menu.title}
        </Link>
      ))}
    </div>
  )
}

export default TabMenu
