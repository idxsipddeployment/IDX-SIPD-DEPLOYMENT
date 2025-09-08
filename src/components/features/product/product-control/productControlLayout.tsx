import Menu from '@/components/ui/menu/menu'
import { PRODUCT_CONTROL_MENUS } from '@/CONSTANT/DATA/PRODUCT_CONTROL'

const ProductControlLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className='flex items-start gap-6'>
      <Menu title='Product Control' menus={PRODUCT_CONTROL_MENUS} />
      <div className='flex flex-col gap-6 flex-1'>{children}</div>
    </div>
  )
}

export default ProductControlLayout
