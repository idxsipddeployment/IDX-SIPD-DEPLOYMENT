import AuthCard from './_components/authCard'
import RegisterForm from './_components/registerForm'

const RegisterPage = () => {
  return (
    <div
      className='w-screen h-full flex items-center justify-center p-4 md:p-[120px] bg-cover bg-center bg-no-repeat'
      style={{ backgroundImage: 'url(/auth/background.png)' }}
    >
      <AuthCard>
        <div className='flex flex-col gap-6 w-full'>
          <div className='flex flex-col gap-3'>
            <div className='plabs-headline-semibold-28 text-greyscale-8'>Request Data</div>
            <div className='plabs-body-regular-16 text-greyscale-6'>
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
