import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import { accessTokenStore, refreshTokenStore } from '@/store'
import { AUTH_PLACEHOLDER } from '@/CONSTANT/PLACEHOLDERS/AUTH_PLACEHOLDER'
import { Login } from '@/schemas/auth'

import { useLogin } from '@/query/auth'

import Form from '@/components/ui/form'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { toast } from '@/components/ui/alert/toast'

const initialValues = {
  email: '',
  password: '',
  keep_login: [],
}

const LoginForm = () => {
  const router = useRouter()
  const { reset_password } = router.query
  const [errorMessage, setErrorMessage] = useState('')

  const form = useForm({
    resolver: zodResolver(Login),
    defaultValues: initialValues,
  })

  const { mutate, isPending } = useLogin({
    onSuccess(data) {
      const { access_token, refresh_token } = data.data.data
      accessTokenStore.setState(access_token)
      refreshTokenStore.setState(refresh_token)
      router.push('/')
    },
    onError(error) {
      if (error.response.status == 400) {
        setErrorMessage(error.response.data.message)
      }
    },
  })

  const onSave = (data: Login) => {
    setErrorMessage('')
    // Keep keep_login as array for API
    const formData = {
      ...data,
      keep_login: data.keep_login,
    }
    mutate(formData)
  }

  useEffect(() => {
    if (reset_password === 'success') {
      toast.success({ title: AUTH_PLACEHOLDER.RESET_PASSWORD_SUCCESSFULLY })
    }
  }, [reset_password])

  return (
    <Form form={form} onSave={onSave} className='gap-6' isSubmitting={isPending}>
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
          <Link href='/auth/forgot-password' className='self-end plabs-title-medium-14 text-main hover:text-main-7'>
            {AUTH_PLACEHOLDER.COMMON.FORGOT_PASSWORD}
          </Link>
        </div>
        <Form.Checkbox name='keep_login' options={[{ label: 'Keep me logged in', value: 'true' }]} />
        {errorMessage && <p className='plabs-body-regular-12 text-brand'>{errorMessage}</p>}
      </div>
      <Form.Button>{AUTH_PLACEHOLDER.COMMON.LOGIN}</Form.Button>
    </Form>
  )
}

export default LoginForm
