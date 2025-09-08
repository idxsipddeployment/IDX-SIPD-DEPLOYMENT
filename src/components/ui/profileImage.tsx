import { cn } from '@/lib/utils'
import Image from 'next/image'

interface ProfileImageProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string
}

const ProfileImage = (props: ProfileImageProps) => {
  const { src, className, ...rest } = props

  return (
    <div className={cn('w-[120px] h-[120px] border rounded-full', className)} {...rest}>
      <Image
        src={src ?? ''}
        alt='image'
        width={0}
        height={0}
        sizes='100vw'
        className='w-full h-full object-cover rounded-full'
      />
    </div>
  )
}

export default ProfileImage
