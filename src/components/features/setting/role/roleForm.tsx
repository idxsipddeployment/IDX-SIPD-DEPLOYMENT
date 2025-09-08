import FormAccordion from '@/components/ui/accordion/formAccordion'
import Form from '@/components/ui/form'
import PermissionTable from './permissionTable'
import { useForm } from 'react-hook-form'
import { useEffect, useMemo, useState } from 'react'
import { GLOBAL_PLACEHOLDER } from '@/CONSTANT/PLACEHOLDERS/GLOBAL_PLACEHOLDER'

export type Permission = {
  module: string
  create: boolean
  read: boolean
  update: boolean
  delete: boolean
}

type RoleFormProps = {
  initialValues?: { name: string; userLevel: number | string; description: string }
  permissions: Permission[]
  setPermissions: React.Dispatch<React.SetStateAction<Permission[]>>
  onSave: (data: any) => void
  onCancel: () => void
  isLoading: boolean
  isSubmitting: boolean
  isEdit?: boolean
}

const LEVELS = [
  { label: '1', value: 1 },
  { label: '2', value: 2 },
]

const MODULES = [
  'dashboard_analysis',
  'mailbox_broadcast',
  'mailbox_mail',
  'licensee_data',
  'licensee_control',
  'licensee_document',
  'report',
  'approval_product',
  'approval_billing',
  'settings_role',
  'settings_users',
]

export const DEFAULT_PERMISSIONS = MODULES.map((module) => ({
  module,
  create: false,
  read: false,
  update: false,
  delete: false,
}))

const RoleForm = ({
  initialValues,
  permissions,
  setPermissions,
  onSave,
  onCancel,
  isLoading,
  isSubmitting,
  isEdit,
}: RoleFormProps) => {
  const form = useForm({
    defaultValues: initialValues,
  })

  const handlePermissionChange = (idx: number, key: string, value: boolean) => {
    setPermissions((prev) => {
      const updated = [...prev]
      updated[idx] = { ...updated[idx], [key]: value }
      return updated
    })
  }

  const handleSave = (data: any) => {
    onSave({ ...data, permissions })
  }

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
    <Form
      onSave={handleSave}
      form={form}
      type='grid'
      disabled={!canEdit}
      isLoading={isLoading}
      isSubmitting={isSubmitting}
    >
      <FormAccordion title='Role Information'>
        <div className='flex flex-col gap-4'>
          <Form.Input name='name' label='Name' placeholder='Enter Role Name' />
          <Form.Select name='userLevel' label='User Level' options={LEVELS} placeholder='Choose User Level' />
          <Form.Textarea name='description' label='Description' placeholder='Enter Description..' />
        </div>
      </FormAccordion>
      <FormAccordion title='Permission Information'>
        <PermissionTable permissions={permissions} onChange={handlePermissionChange} disabled={!canEdit} />
      </FormAccordion>
      <div className='flex items-center justify-center gap-3 mt-6'>
        {canEdit && (
          <Form.Button className='w-full max-w-64 btn-outline-greyscale btn-sm' type='button' onClick={onCancel}>
            {GLOBAL_PLACEHOLDER.CANCEL}
          </Form.Button>
        )}
        {((!!initialValues && canEdit) || !initialValues) && (
          <Form.Button className='w-full max-w-64 btn-brand btn-sm' type='submit'>
            Save Role
          </Form.Button>
        )}
      </div>
    </Form>
  )
}

export default RoleForm
