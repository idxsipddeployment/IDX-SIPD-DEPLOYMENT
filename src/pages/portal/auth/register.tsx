import Link from 'next/link'
import AuthCard from './_components/authCard'
import RegisterForm from './_components/registerForm'
import { Icons } from '@/components/ui/icons'
import { AUTH_PLACEHOLDER } from '@/CONSTANT/PLACEHOLDERS/AUTH_PLACEHOLDER'

const RegisterPage = () => {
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
            <div className='plabs-headline-regular-24 md:plabs-headline-semibold-28 text-greyscale-8'>Register </div>
            <div className='plabs-body-regular-14 md:plabs-body-regular-16 text-greyscale-6'>
              Please insert your credentials to create your account.
            </div>
          </div>
          <RegisterForm />
        </div>
      </AuthCard>
    </div>
  )
}

export default RegisterPage
