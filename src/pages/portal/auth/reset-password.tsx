import { AUTH_PLACEHOLDER } from '@/CONSTANT/PLACEHOLDERS/AUTH_PLACEHOLDER'

import AuthCard from './_components/authCard'
import ChangePasswordForm from './_components/changePasswordForm'
import { useRouter } from 'next/router'
import { useCheckResetToken } from '@/query/auth'
import { useEffect } from 'react'
import { Icons } from '@/components/ui/icons'

const ResetPasswordPage = () => {
  const router = useRouter()
  const { token, email } = router.query

  const { error, isPending } = useCheckResetToken({
    email: email as string,
    token: token as string,
  })

  // useEffect(() => {
  //   if ((!token || !email) && router.isReady) {
  //     router.push('/auth/login')
  //   }
  // }, [token, email, router])

  useEffect(() => {
    //@ts-ignore
    if (error?.status == 400) {
      router.replace('/portal/auth/forgot-password?expired=true')
    }
  }, [error])

  return (
    <div
      className='w-screen h-screen flex items-center justify-start p-4 md:p-[120px] bg-cover bg-center bg-no-repeat'
      style={{ backgroundImage: 'url(/auth/background.png)' }}
    >
      <AuthCard>
        {!isPending ? (
          <Icons.LoaderCircle className='w-12 h-12 animate-spin' />
        ) : (
          <div className='flex flex-col gap-6 w-full'>
            <div className='flex flex-col gap-3'>
              <div className='plabs-headline-regular-24 md:plabs-headline-semibold-28 text-greyscale-8'>
                {AUTH_PLACEHOLDER.CHANGE_PASSWORD_TITLE}
              </div>
              <div className='plabs-body-regular-14 md:plabs-body-regular-16 text-greyscale-6'>
                {AUTH_PLACEHOLDER.CHANGE_PASSWORD_SUBTITLE}
              </div>
            </div>
            <ChangePasswordForm />
          </div>
        )}
      </AuthCard>
    </div>
  )
}

export default ResetPasswordPage
