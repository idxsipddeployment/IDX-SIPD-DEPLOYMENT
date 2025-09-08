import { useRouter } from 'next/router'
import { useForm } from 'react-hook-form'
import Dashboard from '@/components/ui/layout/portalDashboard'
import { Icons } from '@/components/ui/icons'
import Form from '@/components/ui/form'
import FormAccordion from '@/components/ui/accordion/formAccordion'

const Page = () => {
  const router = useRouter()

  const form = useForm({
    defaultValues: {
      dataPeriod: '20 April 2025 - 20 June 2025',
      dataType: 'trading-status',
      message: 'I want to request historical data from 2020 April 2025 - 20 June 2025 for BBCA',
      requestLetter: '',
    },
  })

  const handleSubmit = (data: any) => {
    // Handle form submission
    console.log('Submitting request:', data)
    // TODO: Call API to submit request
    router.push('/portal/product/product-one-time-purchase')
  }

  const handleCancel = () => {
    router.push('/portal/product/product-one-time-purchase')
  }

  return (
    <div className='flex flex-col gap-6'>
      {/* Header */}
      <div className='flex items-center gap-2'>
        <Icons.ContractIcon className='w-5 h-5 text-brand' />
        <div className='plabs-title-medium-16 text-greyscale-10'>Request Product</div>
      </div>

      {/* Request Form */}
      <FormAccordion title='Request Details'>
        <Form form={form} onSave={handleSubmit} isLoading={false} isSubmitting={false}>
          <div className='flex flex-col gap-4'>
            {/* Data Period */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label required tooltip='Select the data period for your request'>
                Data Period
              </Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :
                <Form.Select
                  name='dataPeriod'
                  placeholder='20 April 2025 - 20 June 2025'
                  options={[
                    { value: '20 April 2025 - 20 June 2025', label: '20 April 2025 - 20 June 2025' },
                    { value: 'January 2025 - March 2025', label: 'January 2025 - March 2025' },
                    { value: 'October 2024 - December 2024', label: 'October 2024 - December 2024' },
                  ]}
                  className='w-full'
                />
              </div>
            </div>

            {/* Data Type */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label required tooltip='Select the type of data you need'>
                Data Type
              </Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :
                <Form.Select
                  name='dataType'
                  placeholder='Choose data type'
                  options={[
                    { value: 'trading-status', label: 'Trading Status' },
                    { value: 'stock-data', label: 'Stock Data' },
                    { value: 'index-data', label: 'Index Data' },
                    { value: 'derivative-data', label: 'Derivative Data' },
                  ]}
                  className='w-full'
                />
              </div>
            </div>

            {/* Messages */}
            <div className='grid grid-cols-3 gap-4 items-start'>
              <Form.Label required tooltip='Enter your request message' className='pt-2'>
                Messages
              </Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :
                <Form.Textarea name='message' placeholder='Enter your message here...' rows={4} className='w-full' />
              </div>
            </div>

            {/* Request Letter */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Upload your request letter document'>Request Letter</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :
                <Form.Upload name='requestLetter' maxSize={5 * 1024 * 1024} className='w-full' />
              </div>
            </div>
          </div>

          <div className='flex items-center justify-center gap-3 mt-4'>
            <Form.Button className='w-full max-w-40 btn-outline-brand btn-sm' type='button' onClick={handleCancel}>
              Cancel
            </Form.Button>
            <Form.Button className='w-full max-w-40 btn-brand btn-sm' type='submit'>
              Request Data
            </Form.Button>
          </div>
        </Form>
      </FormAccordion>
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
