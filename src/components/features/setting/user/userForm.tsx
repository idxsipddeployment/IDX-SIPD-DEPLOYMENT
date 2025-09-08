import Form from '@/components/ui/form'
import { useForm } from 'react-hook-form'
import { useEffect, useMemo } from 'react'
import { GLOBAL_PLACEHOLDER } from '@/CONSTANT/PLACEHOLDERS/GLOBAL_PLACEHOLDER'
import FormAccordion from '@/components/ui/accordion/formAccordion'

const ROLES = [
  { label: 'Company Admin', value: 'Company Admin' },
  { label: 'Super Admin', value: 'Super Admin' },
  { label: 'Sales Marketing', value: 'Sales Marketing' },
]
const LEVELS = [
  { label: '1', value: 1 },
  { label: '2', value: 2 },
]

const UserForm = ({
  initialValues,
  isEdit,
  isSubmitting,
  isLoading,
  onCancel,
  onSave,
  isProfile,
}: {
  initialValues?: any
  isEdit?: boolean
  isSubmitting?: boolean
  isLoading?: boolean
  onCancel?: () => void
  onSave: (data: any) => void
  isProfile?: boolean
}) => {
  const form = useForm({
    defaultValues: {
      name: '',
      email: '',
      role: '',
      userLevel: '',
      division: '',
      title: '',
      password: '',
      confirmPassword: '',
      image: null,
      isActive: true,
    },
  })

  useEffect(() => {
    if (initialValues) {
      form.reset(initialValues)
    }
  }, [initialValues])

  const canEdit = useMemo(() => {
    if (!initialValues) return true
    return isEdit
  }, [initialValues, isEdit])

  return (
    <Form onSave={onSave} form={form} type='grid' disabled={!canEdit} isLoading={isLoading} isSubmitting={isSubmitting}>
      <FormAccordion title='User Information'>
        <div className='flex flex-col gap-4'>
          {initialValues && canEdit && !isProfile && (
            <Form.Switch name='isActive' label='Active' tooltip='Enable or disable user account' />
          )}
          <Form.Input name='name' label='Name' placeholder='Enter User Name' tooltip='Full name of the user' />
          <Form.Input name='email' label='Email' placeholder='Enter User Email' tooltip='Email address of the user' />
          <Form.Select
            name='role'
            label='Role'
            options={ROLES}
            placeholder='Choose Role Type'
            tooltip='User role in the system'
          />
          <Form.Select
            name='userLevel'
            label='User Level'
            options={LEVELS}
            placeholder='Choose User Level'
            tooltip='User access level'
          />
          <Form.Input
            name='division'
            label='Division'
            placeholder='Enter User Division'
            tooltip='User division or department'
          />
          <Form.Input name='title' label='Title' placeholder='Enter User Title' tooltip='Job title of the user' />
          {!initialValues && (
            <>
              <Form.Input
                name='password'
                label='Password'
                placeholder='Enter Password'
                type='password'
                tooltip='User password'
              />
              <Form.Input
                name='confirmPassword'
                label='Confirm Password'
                placeholder='Confirm Password'
                type='password'
                tooltip='Confirm the user password'
              />
            </>
          )}
          <Form.Upload
            name='image'
            label='Image Photo'
            placeholder='Click to browse or drag & drop. Maximum file size is 5 mb.'
            view='profile'
            tooltip='Upload user profile photo'
          />
        </div>
      </FormAccordion>
      <div className='flex items-center justify-center gap-3 mt-6'>
        {canEdit && (
          <Form.Button className='w-full max-w-64 btn-outline-brand btn-sm' type='button' onClick={onCancel}>
            {GLOBAL_PLACEHOLDER.CANCEL}
          </Form.Button>
        )}
        {((!!initialValues && canEdit) || !initialValues) && (
          <Form.Button
            className='w-full max-w-64 btn-brand btn-sm'
            type='submit'
            onClick={() => form.handleSubmit(onSave)()}
          >
            {GLOBAL_PLACEHOLDER.SAVE_DATA}
          </Form.Button>
        )}
      </div>
    </Form>
  )
}

export default UserForm
