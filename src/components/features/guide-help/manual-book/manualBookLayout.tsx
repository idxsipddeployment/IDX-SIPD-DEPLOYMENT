import TabMenu from '@/components/ui/menu/tabMenu'
import { MANUAL_BOOK_MENUS } from '@/CONSTANT/DATA/MANUAL_BOOK'

const ManualBookLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className='flex flex-col'>
      <TabMenu menus={MANUAL_BOOK_MENUS} />
      <div className='flex flex-col gap-6 flex-1'>{children}</div>
    </div>
  )
}

export default ManualBookLayout
