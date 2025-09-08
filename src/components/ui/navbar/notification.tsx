import { Icons } from '../icons'

const Notification = () => {
  return (
    <div className='w-10 h-10 flex-none flex items-center justify-center border border-greyscale-3 rounded-lg'>
      <Icons.Bell className='w-4 h-4 text-greyscale-10' />
    </div>
  )
}

export default Notification
