import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog/dialog'
import Form from '@/components/ui/form'
import moment from 'moment'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'

const discountTypeOptions = [
  { label: 'Percentage', value: 'Percentage' },
  { label: 'Amount', value: 'Amount' },
]

const defaultValues = {
  discountType: '',
  discountAmount: '',
  discountPeriod: null,
}

const DiscountDialogForm = ({
  open,
  onOpenChange,
  data,
  onDelete,
}: {
  open: boolean
  onOpenChange: (v: boolean) => void
  data: any
  onDelete: () => void
}) => {
  const form = useForm({
    defaultValues,
  })

  useEffect(() => {
    if (data) {
      form.reset({
        ...data,
        discountPeriod: {
          from: data.discountDateFrom,
          to: data.discountDateTo,
        },
      })
    }
  }, [data])

  const onClose = () => {
    form.reset(defaultValues)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className='max-w-3xl flex flex-col gap-6 plabs-title-medium-20 text-greyscale-8'>
        <DialogHeader>
          <DialogTitle>Discount Details</DialogTitle>
        </DialogHeader>
        <Form
          form={form}
          onSave={(e) => {
            console.log('e', e)
          }}
          type='grid'
        >
          <Form.Select
            name='discountType'
            label='Discount Type'
            placeholder='Choose discount type'
            tooltip='Type of discount to apply'
            options={discountTypeOptions}
            span='lg:col-span-2'
          />
          <Form.Input name='discountAmount' label='Discount Amount' placeholder='Enter discount amount' tooltip='Amount of discount' />
          <Form.Calendar
            name='discountPeriod'
            label='Discount Period'
            placeholder='Choose discount start date'
            mode='range'
            tooltip='Period when discount is valid'
          />
          <div className='flex justify-center gap-2'>
            <Form.Button type='button' className='btn-outline-greyscale w-full max-w-64' onClick={onClose}>
              Cancel
            </Form.Button>

            <Form.Button type='submit' className='btn-brand w-full max-w-64'>
              Save
            </Form.Button>
          </div>
        </Form>
      </DialogContent>
    </Dialog>
  )
}

export default DiscountDialogForm
