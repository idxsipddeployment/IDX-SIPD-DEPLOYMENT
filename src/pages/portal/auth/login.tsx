import Link from 'next/link'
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
              Login to IDX Data Service Portal
            </div>
            <div className='plabs-body-regular-14 md:plabs-body-regular-16 text-greyscale-6'>
              Please input your email address and password for accessing IDX Data Service Portal.
            </div>
          </div>
          <LoginForm />
          <div className='flex justify-center items-center'>
            <span className='plabs-body-regular-14 text-greyscale-6'>Don’t have an account? </span>
            <Link href='/portal/auth/register' className='plabs-body-semibold-14 text-brand ml-1'>
              Register
            </Link>
          </div>
        </div>
      </AuthCard>
    </div>
  )
}

export default LoginPage
