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
          <Link
            href='/portal/auth/forgot-password'
            className='self-end plabs-title-medium-14 text-main hover:text-main-7'
          >
            {AUTH_PLACEHOLDER.COMMON.FORGOT_PASSWORD}
          </Link>
        </div>
        {errorMessage && <p className='plabs-body-regular-12 text-brand'>{errorMessage}</p>}
      </div>
      <Form.Button>{AUTH_PLACEHOLDER.COMMON.LOGIN}</Form.Button>
    </Form>
  )
}

export default LoginForm
