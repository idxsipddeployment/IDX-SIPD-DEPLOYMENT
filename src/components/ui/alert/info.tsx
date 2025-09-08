import { cn } from '@/lib/utils'
import { Icons } from '../icons'

interface InfoProps {
  title: string
  description: string
  type?: string
}

const getInfoStyle = (type: string) => {
  switch (type) {
    case 'danger':
      return {
        container: 'bg-red-1',
        title: 'text-red-8',
        description: 'text-red-7',
      }
    default:
      return {
        container: 'bg-greyscale-0',
        title: 'text-greyscale-10',
        description: 'text-greyscale-6',
      }
  }
}

const Info = ({ title, description, type = 'danger' }: InfoProps) => {
  const style = getInfoStyle(type)

  return (
    <div className={cn('flex items-start gap-2 p-4 rounded-md', style.container)}>
      <div>
        <Icons.TriangleAlert className='w-5 h-5 text-red-8' />
      </div>
      <div className='flex flex-col gap-1'>
        <div className={cn('plabs-title-medium-16', style.title)}>{title}</div>
        <div className={cn('plabs-caption-regular-14', style.description)}>{description}</div>
      </div>
    </div>
  )
}

export default Info
