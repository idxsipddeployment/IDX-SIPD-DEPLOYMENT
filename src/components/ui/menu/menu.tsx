import { PRODUCT_CONTROL_MENUS } from '@/CONSTANT/DATA/PRODUCT_CONTROL'
import { Icons } from '../icons'
import Link from 'next/link'
import { useMemo } from 'react'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

interface MenuProps {
  icon?: any
  title: string
  menus: { title: string; link: string }[]
}

const Menu = ({
  title,
  menus = PRODUCT_CONTROL_MENUS,
  icon = <Icons.FolderIcon className='w-5 h-5 text-brand' />,
}: MenuProps) => {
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
    <div className='border border-greyscale-4 bg-greyscale-2 rounded-xl w-[260px] p-4 flex-none flex flex-col gap-6'>
      <div className='flex items-center gap-2'>
        {icon}
        <div className='plabs-title-medium-14 text-greyscale-10'>{title}</div>
      </div>
      <div className='flex flex-col'>
        {currentMenu.map((menu) => (
          <Link
            href={menu.link}
            key={menu.title}
            className={cn(
              'plabs-title-medium-12 text-greyscale-8 p-2',
              menu.isActive && 'bg-greyscale-0 text-brand rounded-md',
            )}
          >
            {menu.title}
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Menu
