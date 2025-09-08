import Dialog from '@/components/ui/dialog'
import Form from '@/components/ui/form'
import { useForm } from 'react-hook-form'
import { AUTH_PLACEHOLDER } from '@/CONSTANT/PLACEHOLDERS/AUTH_PLACEHOLDER'
import { GLOBAL_PLACEHOLDER } from '@/CONSTANT/PLACEHOLDERS/GLOBAL_PLACEHOLDER'

const ChangePasswordDialog = ({
  open,
  onOpenChange,
  onSubmit,
  isSubmitting,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (data: any) => void
  isSubmitting?: boolean
}) => {
  const form = useForm({
    defaultValues: {
      newPassword: '',
      confirmPassword: '',
    },
  })

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      title={AUTH_PLACEHOLDER.CHANGE_PASSWORD_TITLE}
      description='Fill the field below to change password'
    >
      <Form onSave={onSubmit} form={form} isSubmitting={isSubmitting}>
        <div className='grid grid-cols-2 gap-3'>
          <Form.Input
            name='newPassword'
            label={AUTH_PLACEHOLDER.COMMON.NEW_PASSWORD}
            placeholder={AUTH_PLACEHOLDER.COMMON.NEW_PASSWORD_PLACEHOLDER}
            type='password'
          />
          <Form.Input
            name='confirmPassword'
            label={AUTH_PLACEHOLDER.COMMON.CONFIRM_PASSWORD}
            placeholder={AUTH_PLACEHOLDER.COMMON.CONFIRM_PASSWORD_PLACEHOLDER}
            type='password'
          />
        </div>
        <div className='flex items-center justify-center gap-3 mt-6'>
          <Form.Button
            className='w-full max-w-64 btn-outline-greyscale btn-sm'
            type='button'
            onClick={() => onOpenChange(false)}
          >
            {GLOBAL_PLACEHOLDER.CANCEL}
          </Form.Button>
          <Form.Button
            className='w-full max-w-64 btn-brand btn-sm'
            type='submit'
            onClick={() => form.handleSubmit(onSubmit)()}
          >
            {AUTH_PLACEHOLDER.COMMON.CHANGE_PASSWORD}
          </Form.Button>
        </div>
      </Form>
    </Dialog>
  )
}

export default ChangePasswordDialog
