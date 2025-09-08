import Image from 'next/image'
import Logo from '@/assets/logo-2.svg'
import Link from 'next/link'

import { Card } from '@/components/ui/card/card'
import IdxText from '@/components/ui/wppStreamText'

interface AuthCardProps {
  readonly children: React.ReactNode
}

const AuthCard = ({ children }: AuthCardProps) => {
  return (
    <Card className='w-full max-w-[600px] p-6 md:px-9 md:py-12 flex flex-col gap-[40px] md:gap-[60px] items-center'>
      <Image src={Logo} alt='logo' className='w-auto h-[120px] object-contain' />
      {children}
      <div className='w-full flex flex-row items-center justify-between'>
        <IdxText />

        <div className='flex flex-row items-center gap-4'>
          <Link href='/privacy-policy' className='plabs-body-semibold-14 text-brand'>
            Privacy Policy
          </Link>
          <Link href='/terms-conditions' className='plabs-body-semibold-14 text-brand'>
            Terms & Conditions
          </Link>
        </div>
      </div>
    </Card>
  )
}

export default AuthCard
