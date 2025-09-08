import { useRouter } from 'next/router'
import { useForm } from 'react-hook-form'
import { useState } from 'react'
import Dashboard from '@/components/ui/layout/portalDashboard'
import CardBorder from '@/components/ui/card/cardBorder'
import Form from '@/components/ui/form'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import { Icons } from '@/components/ui/icons'
import { Button } from '@/components/ui/button/button'
import { UnitOfCountFormData, UNIT_OF_COUNT_FORM_OPTIONS } from '@/CONSTANT/DATA/UNIT_OF_COUNT'

const Page = () => {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const form = useForm<UnitOfCountFormData>({
    defaultValues: {
      type: 'unit-of-count',
      marketCategory: 'equity-derivative',
      period: 'april',
      typeAUser: 10,
      typeBUser: 1000,
      publicDisplayUoC: 1000,
    },
  })

  const handleSubmit = async (data: UnitOfCountFormData) => {
    setIsSubmitting(true)
    try {
      console.log('Unit of Count submission data:', data)
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))
      alert('Unit of Count submitted successfully!')
      router.push('/portal/report/unit-of-count')
    } catch (error) {
      console.error('Error submitting Unit of Count:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <CardBorder className='w-full flex flex-col gap-6 bg-greyscale-0'>
      {/* Header */}
      <div className='w-full flex items-center justify-between'>
        <div className='flex items-center gap-2'>
          <Icons.FolderIcon className='w-5 h-5 text-brand' />
          <div className='plabs-title-medium-16 text-greyscale-10'>Unit of Count</div>
        </div>
        <Button
          onClick={() => router.push('/portal/report/unit-of-count')}
          className='btn-brand btn-sm'
          disabled={isSubmitting}
        >
          Submit UoC
        </Button>
      </div>

      {/* Form */}
      <Form form={form} onSave={handleSubmit}>
        <FormAccordion title='Unit of Count Information'>
          <div className='flex flex-col gap-4'>
            {/* Type */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Report type'>Type</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                : <Form.Select name='type' options={UNIT_OF_COUNT_FORM_OPTIONS.types} disabled className='w-full' />
              </div>
            </div>

            {/* Market Category */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Market category type'>Market Category</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :{' '}
                <Form.Select
                  name='marketCategory'
                  options={UNIT_OF_COUNT_FORM_OPTIONS.marketCategories}
                  disabled
                  className='w-full'
                />
              </div>
            </div>

            {/* Period */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Reporting period'>Period</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :
                <div className='flex items-center gap-2 w-full'>
                  <Form.Select name='period' options={UNIT_OF_COUNT_FORM_OPTIONS.periods} disabled className='flex-1' />
                  <Form.Select
                    name='year'
                    options={UNIT_OF_COUNT_FORM_OPTIONS.years}
                    disabled
                    className='flex-1'
                    defaultValue='2025'
                  />
                </div>
              </div>
            </div>

            {/* IDX Itch Total View Section */}
            <div className='mt-6 mb-4'>
              <div className='plabs-title-medium-16 text-brand'>IDX Itch Total View</div>
            </div>

            {/* Type A User */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Number of Type A users'>Type A User</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                : <Form.Input name='typeAUser' type='number' className='w-full' />
              </div>
            </div>

            {/* Type B User */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Number of Type B users'>Type B User</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                : <Form.Input name='typeBUser' type='number' className='w-full' />
              </div>
            </div>

            {/* Public Display View Section */}
            <div className='mt-6 mb-4'>
              <div className='plabs-title-medium-16 text-brand'>Public Display</div>
            </div>

            {/* Public Display UoC */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Public display unit of count'>Public Display UoC</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :{' '}
                <Form.Select
                  name='publicDisplayUoC'
                  options={UNIT_OF_COUNT_FORM_OPTIONS.publicDisplayUoC}
                  className='w-full'
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className='flex items-center justify-center mt-6'>
              <Form.Button type='submit' className='w-full max-w-40 btn-brand btn-sm' disabled={isSubmitting}>
                {isSubmitting ? 'Submitting...' : 'Submit UoC'}
              </Form.Button>
            </div>
          </div>
        </FormAccordion>
      </Form>
    </CardBorder>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
