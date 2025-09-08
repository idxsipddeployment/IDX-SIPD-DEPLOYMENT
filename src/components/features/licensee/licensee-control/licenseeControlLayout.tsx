import Menu from '@/components/ui/menu/menu'
import { LICENSEE_CONTROL_MENUS } from '@/CONSTANT/DATA/LICENSEE_CONTROL'

const LicenseeControlLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className='flex items-start gap-6'>
      <Menu title='Licensee Control' menus={LICENSEE_CONTROL_MENUS} />
      <div className='flex flex-col gap-6 flex-1'>{children}</div>
    </div>
  )
}

export default LicenseeControlLayout
