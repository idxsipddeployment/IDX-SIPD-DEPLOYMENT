import { AUTH_PLACEHOLDER } from '@/CONSTANT/PLACEHOLDERS/AUTH_PLACEHOLDER'

import AuthCard from './_components/authCard'
import LoginForm from './_components/loginForm'

const LoginPage = () => {
  return (
    <div
      className='w-screen h-screen flex items-center justify-start p-4 md:p-[120px] bg-cover bg-center bg-no-repeat'
      style={{ backgroundImage: 'url(/auth/background.png)' }}
    >
      <AuthCard>
        <div className='flex flex-col gap-6 w-full'>
          <div className='flex flex-col gap-3'>
            <div className='plabs-headline-regular-24 md:plabs-headline-semibold-28 text-greyscale-8'>
              {AUTH_PLACEHOLDER.LOGIN_TITLE}
            </div>
            <div className='plabs-body-regular-14 md:plabs-body-regular-16 text-greyscale-6'>
              {AUTH_PLACEHOLDER.LOGIN_SUBTITLE}
            </div>
          </div>
          <LoginForm />
        </div>
      </AuthCard>
    </div>
  )
}

export default LoginPage
