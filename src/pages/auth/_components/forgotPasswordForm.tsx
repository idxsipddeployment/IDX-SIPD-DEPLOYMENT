import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import { toast } from '@/components/ui/alert/toast'
import { useForgotPassword } from '@/query/auth'
import { ForgotPassword } from '@/schemas/auth'
import Form from '@/components/ui/form'
import { AUTH_PLACEHOLDER } from '@/CONSTANT/PLACEHOLDERS/AUTH_PLACEHOLDER'

const initialValues = {
  email: '',
}

const ForgotPasswordForm = () => {
  const [countdown, setCountdown] = useState(0)
  const { mutate, isPending } = useForgotPassword({})

  const form = useForm({
    resolver: zodResolver(ForgotPassword),
    defaultValues: initialValues,
  })

  const onSave = (data: ForgotPassword) => {
    mutate(data, {
      onSuccess() {
        setCountdown(30) // start the 30-second countdown after click
      },
      onError(error) {
        toast.error({ title: error?.response?.data?.message })
      },
    })
  }

  // Start a timer when countdown > 0.
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000)
      return () => clearTimeout(timer)
    }
  }, [countdown])

  return (
    <Form form={form} onSave={onSave} className='gap-6' isSubmitting={isPending}>
      <div className='flex flex-col gap-4'>
        <Form.Input
          label={AUTH_PLACEHOLDER.COMMON.EMAIL}
          name='email'
          placeholder={AUTH_PLACEHOLDER.COMMON.EMAIL_PLACEHOLDER}
        />
      </div>
      <Form.Button disabled={countdown > 0}>
        {countdown > 0 ? `Try again ${countdown} sec` : AUTH_PLACEHOLDER.COMMON.SEND_EMAIL}
      </Form.Button>
    </Form>
  )
}

export default ForgotPasswordForm
