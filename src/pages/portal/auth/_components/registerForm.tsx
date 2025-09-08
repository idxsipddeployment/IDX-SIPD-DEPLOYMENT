import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import { AUTH_PLACEHOLDER } from '@/CONSTANT/PLACEHOLDERS/AUTH_PLACEHOLDER'
import { Register } from '@/schemas/auth'

import Form from '@/components/ui/form'
import { useState } from 'react'
import { useRouter } from 'next/router'

const initialValues = {
  full_name: '',
  email: '',
  password: '',
  confirm_password: '',
  keep_login: [],
}

const RegisterForm = () => {
  const router = useRouter()
  const [errorMessage, setErrorMessage] = useState('')

  const form = useForm({
    resolver: zodResolver(Register),
    defaultValues: initialValues,
  })

  const onSave = (data: Register) => {
    setErrorMessage('')
    console.log('Register data:', data)

    // Simulate successful registration
    router.push('/portal/registration/finish-registration')
  }

  return (
    <Form form={form} onSave={onSave} className='gap-6'>
      <div className='flex flex-col gap-4'>
        <Form.Input
          label={AUTH_PLACEHOLDER.COMMON.FULL_NAME}
          name='full_name'
          placeholder={AUTH_PLACEHOLDER.COMMON.FULL_NAME_PLACEHOLDER}
        />
        <Form.Input
          label={AUTH_PLACEHOLDER.COMMON.EMAIL}
          name='email'
          placeholder={AUTH_PLACEHOLDER.COMMON.EMAIL_PLACEHOLDER}
        />
        <Form.Password
          label={AUTH_PLACEHOLDER.COMMON.PASSWORD}
          name='password'
          placeholder={AUTH_PLACEHOLDER.COMMON.PASSWORD_PLACEHOLDER}
        />
        <Form.Password
          label={AUTH_PLACEHOLDER.COMMON.CONFIRM_PASSWORD}
          name='confirm_password'
          placeholder={AUTH_PLACEHOLDER.COMMON.CONFIRM_PASSWORD_PLACEHOLDER}
        />
        {errorMessage && <p className='plabs-body-regular-12 text-brand'>{errorMessage}</p>}
      </div>
      <Form.Button>{AUTH_PLACEHOLDER.COMMON.CREATE_ACCOUNT}</Form.Button>
    </Form>
  )
}

export default RegisterForm
