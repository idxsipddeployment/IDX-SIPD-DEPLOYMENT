import { useForm } from 'react-hook-form'
import { AUTH_PLACEHOLDER } from '@/CONSTANT/PLACEHOLDERS/AUTH_PLACEHOLDER'
import { zodResolver } from '@hookform/resolvers/zod'

import { ChangePassword } from '@/schemas/auth'
import Form from '@/components/ui/form'
import { useResetPassword } from '@/query/auth'
import { useRouter } from 'next/router'
import { toast } from '@/components/ui/alert/toast'

const initialValues = {
  confirm_password: '',
  new_password: '',
}

const ChangePasswordForm = () => {
  const router = useRouter()
  const { token, email } = router.query
  const { mutate, isPending } = useResetPassword({})

  const form = useForm({
    resolver: zodResolver(ChangePassword),
    defaultValues: initialValues,
  })

  const onSave = (data: ChangePassword) => {
    const payload = {
      email: email as string,
      token: token as string,
      password: data.new_password,
    }

    mutate(payload, {
      onSuccess() {
        router.replace('/portal/auth/login?reset-password=success')
      },
      onError(error) {
        toast.error({ title: error.response.data.message })
      },
    })
  }

  return (
    <Form form={form} onSave={onSave} className='gap-6' isSubmitting={isPending}>
      <div className='flex flex-col gap-4'>
        <Form.Password
          label={AUTH_PLACEHOLDER.COMMON.NEW_PASSWORD}
          name='new_password'
          placeholder={AUTH_PLACEHOLDER.COMMON.NEW_PASSWORD_PLACEHOLDER}
        />
        <Form.Password
          label={AUTH_PLACEHOLDER.COMMON.CONFIRM_PASSWORD}
          name='confirm_password'
          placeholder={AUTH_PLACEHOLDER.COMMON.CONFIRM_PASSWORD_PLACEHOLDER}
        />
      </div>
      <Form.Button>{AUTH_PLACEHOLDER.COMMON.CHANGE_PASSWORD}</Form.Button>
    </Form>
  )
}

export default ChangePasswordForm
