import { AUTH_PLACEHOLDER } from '@/CONSTANT/PLACEHOLDERS/AUTH_PLACEHOLDER'

import AuthCard from './_components/authCard'
import ForgotPasswordForm from './_components/forgotPasswordForm'
import { Icons } from '@/components/ui/icons'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import { toast } from '@/components/ui/alert/toast'
import { ERROR_PLACEHOLDER } from '@/CONSTANT/PLACEHOLDERS/ERROR_PLACEHOLDER'

const ForgotPasswordPage = () => {
  const router = useRouter()
  const { expired } = router.query
  const [isRendered, setIsRendered] = useState(false)

  useEffect(() => {
    if (expired && router.isReady && isRendered) {
      toast.error({ title: ERROR_PLACEHOLDER.RESET_PASSWORD_LINK_EXPIRED })
    }
    setIsRendered(true)
  }, [router, isRendered])

  return (
    <div
      className='w-screen h-screen flex items-center justify-start p-4 md:p-[120px] bg-cover bg-center bg-no-repeat'
      style={{ backgroundImage: 'url(/auth/background.png)' }}
    >
      <AuthCard>
        <div className='flex flex-col gap-6 w-full'>
          <Link
            href='/portal/auth/login'
            className='flex items-center plabs-title-medium-16 text-main hover:text-main-7 gap-3 self-start'
          >
            <Icons.ArrowLeft className='w-5 h-5' />
            {AUTH_PLACEHOLDER.COMMON.BACK_TO_LOGIN}
          </Link>
          <div className='flex flex-col gap-3'>
            <div className='plabs-headline-regular-24 md:plabs-headline-semibold-28 text-greyscale-8'>
              {AUTH_PLACEHOLDER.FORGOT_PASSWORD_TITLE}
            </div>
            <div className='plabs-body-regular-14 md:plabs-body-regular-16 text-greyscale-6'>
              {AUTH_PLACEHOLDER.FORGOT_PASSWORD_SUBTITLE}
            </div>
          </div>
          <ForgotPasswordForm />
        </div>
      </AuthCard>
    </div>
  )
}

export default ForgotPasswordPage
