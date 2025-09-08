import CardBorder from '@/components/ui/card/cardBorder'
import { Icons } from '@/components/ui/icons'

const RegistrationLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <CardBorder className='w-full flex flex-col gap-6 bg-greyscale-0'>
      <div className='flex items-center gap-2'>
        <Icons.ClipboardList className='w-6 h-6 text-red-600' />
        <span className='plabs-title-medium-16 text-greyscale-10'>Finish Registration</span>
      </div>
      <div>{children}</div>
    </CardBorder>
  )
}

export default RegistrationLayout
