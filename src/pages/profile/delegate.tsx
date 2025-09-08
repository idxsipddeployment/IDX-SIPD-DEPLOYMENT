import Dashboard from '@/components/ui/layout/dashboard'
import Form from '@/components/ui/form'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import { Button } from '@/components/ui/button/button'
import { Icons } from '@/components/ui/icons'
import { useForm } from 'react-hook-form'
import { useEffect, useMemo, useState } from 'react'
import { GLOBAL_PLACEHOLDER } from '@/CONSTANT/PLACEHOLDERS/GLOBAL_PLACEHOLDER'
import DetailCard from '@/components/ui/common/detailCard'

const DelegateForm = ({
  initialValues,
  isEdit,
  isSubmitting,
  isLoading,
  onCancel,
  onSave,
}: {
  initialValues?: any
  isEdit?: boolean
  isSubmitting?: boolean
  isLoading?: boolean
  onCancel?: () => void
  onSave: (data: any) => void
}) => {
  const form = useForm({
    defaultValues: {
      delegationName: '',
      date: '',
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
      <FormAccordion title='Delegate Information'>
        <div className='flex flex-col gap-4'>
          <Form.Input
            name='delegationName'
            label='Delegation Name'
            placeholder='Enter Delegation Name'
            tooltip='Name of the person being delegated'
          />
          <Form.Calendar
            name='date'
            label='Delegation Date'
            placeholder='Select Delegation Date'
            mode='range'
            tooltip='Date range for delegation period'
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
            Submit Delegation
          </Form.Button>
        )}
      </div>
    </Form>
  )
}

const DelegatePage = () => {
  const [isEdit, setIsEdit] = useState(false)
  const [initialValues] = useState<any>({
    delegationName: 'Ananda Budi',
    date: '',
  })

  const handleSave = (data: any) => {
    console.log(data)
  }

  const handleCancel = () => {
    setIsEdit(false)
  }

  return (
    <DetailCard
      title='Delegation'
      icon={<Icons.Bookmark2 className='text-brand size-5' />}
      actionButtons={
        <div className='flex gap-2'>
          {!isEdit && (
            <Button className='btn-outline-greyscale btn-sm' icon='edit' onClick={() => setIsEdit(true)}>
              Edit Delegation
            </Button>
          )}
        </div>
      }
    >
      <DelegateForm
        initialValues={initialValues}
        isEdit={isEdit}
        isSubmitting={false}
        isLoading={false}
        onCancel={handleCancel}
        onSave={handleSave}
      />
    </DetailCard>
  )
}

DelegatePage.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default DelegatePage
