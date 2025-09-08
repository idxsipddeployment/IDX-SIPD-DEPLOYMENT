import AuthCard from './_components/authCard'
import LoginForm from './_components/loginForm'

const LoginPage = () => {
  return (
    <div
      className='w-screen h-full flex items-center justify-center p-4 md:p-[120px] bg-cover bg-center bg-no-repeat'
      style={{ backgroundImage: 'url(/auth/background.png)' }}
    >
      <AuthCard>
        <div className='flex flex-col gap-6 w-full'>
          <div className='flex flex-col gap-3'>
            <div className='plabs-headline-semibold-28 text-greyscale-8'>Login to Internal Service Inquiry</div>
            <div className='plabs-body-regular-16 text-greyscale-6'>
              Please input your email address and password for accessing Internal Service Inquiry
            </div>
          </div>
          <LoginForm />
        </div>
      </AuthCard>
    </div>
  )
}

export default LoginPage
