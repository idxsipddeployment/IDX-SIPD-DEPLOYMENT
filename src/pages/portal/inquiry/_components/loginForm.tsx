import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import { AUTH_PLACEHOLDER } from '@/CONSTANT/PLACEHOLDERS/AUTH_PLACEHOLDER'
import { Login } from '@/schemas/auth'

import Form from '@/components/ui/form'
import { useState } from 'react'
import { useRouter } from 'next/router'

const initialValues = {
  email: '',
  password: '',
  keep_login: [],
}

const LoginForm = () => {
  const router = useRouter()
  const [errorMessage, setErrorMessage] = useState('')

  const form = useForm({
    resolver: zodResolver(Login),
    defaultValues: initialValues,
  })

  const onSave = (data: Login) => {
    setErrorMessage('')
    console.log('Login data:', data)

    // Simulate successful login
    router.push('/portal')
  }

  return (
    <Form form={form} onSave={onSave} className='gap-6'>
      <div className='flex flex-col gap-4'>
        <Form.Input
          label={AUTH_PLACEHOLDER.COMMON.EMAIL}
          name='email'
          placeholder={AUTH_PLACEHOLDER.COMMON.EMAIL_PLACEHOLDER}
        />
        <div className='flex flex-col gap-2'>
          <Form.Password
            label={AUTH_PLACEHOLDER.COMMON.PASSWORD}
            name='password'
            placeholder={AUTH_PLACEHOLDER.COMMON.PASSWORD_PLACEHOLDER}
          />
        </div>
        {errorMessage && <p className='plabs-body-regular-12 text-brand'>{errorMessage}</p>}
      </div>
      <Form.Button className='btn-brand w-full h-12'>{AUTH_PLACEHOLDER.COMMON.LOGIN}</Form.Button>
      <Form.Button
        className='btn-outline-greyscale w-full h-12 -mt-4 flex !items-center !justify-center gap-2'
        icon={
          <svg width='20' height='20' viewBox='0 0 21 21' fill='none' xmlns='http://www.w3.org/2000/svg'>
            <path d='M10 1H1V10H10V1Z' fill='#F25022' />
            <path d='M20 1H11V10H20V1Z' fill='#7FBA00' />
            <path d='M10 11H1V20H10V11Z' fill='#00A4EF' />
            <path d='M20 11H11V20H20V11Z' fill='#FFB900' />
          </svg>
        }
      >
        Login with Microsoft
      </Form.Button>
    </Form>
  )
}

export default LoginForm
