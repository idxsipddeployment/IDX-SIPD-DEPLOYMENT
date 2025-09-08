import { useRouter } from 'next/router'
import { useForm } from 'react-hook-form'
import Dashboard from '@/components/ui/layout/portalDashboard'
import { Icons } from '@/components/ui/icons'
import { Button } from '@/components/ui/button/button'
import Form from '@/components/ui/form'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import CardBorder from '@/components/ui/card/cardBorder'

const ProductPurchasedDetailPage = () => {
  const router = useRouter()
  const { id } = router.query

  // Mock product purchased data - in real app this would come from API
  const productPurchasedData = {
    id: id,
    productName: 'IDX Market Data log',
    paymentDate: '17 May 2025',
    dataPeriod: 'January 2025',
    productFiles: [
      {
        name: 'financespreadsheetreport.xlsx',
        type: 'excel',
        size: '2.5 MB',
      },
    ],
  }

  const form = useForm({
    defaultValues: {
      payment_date: productPurchasedData.paymentDate,
      data_period: productPurchasedData.dataPeriod,
    },
  })

  return (
    <div className='flex flex-col gap-6'>
      <CardBorder className='flex flex-col gap-6 bg-greyscale-0'>
        {/* Header */}
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-2'>
            <Icons.ContractIcon className='w-5 h-5 text-brand' />
            <div className='plabs-title-medium-16 text-greyscale-10'>Product Purchased</div>
          </div>
          <Button
            onClick={() => router.back()}
            className='btn-outline-greyscale btn-sm'
            icon={<Icons.ArrowLeft className='w-4 h-4' />}
          >
            Back
          </Button>
        </div>

        {/* Product Purchased Details */}
        <Form form={form} onSave={() => {}}>
          <FormAccordion title='Product Purchased Details'>
            <div className='flex flex-col gap-4'>
              {/* Payment Date */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Date when payment was made'>Payment Date</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='payment_date' disabled className='w-full' />
                </div>
              </div>

              {/* Data Period */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Period of the data'>Data Period</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='data_period' disabled className='w-full' />
                </div>
              </div>

              {/* Product Files */}
              <div className='grid grid-cols-3 gap-4 items-start'>
                <Form.Label tooltip='Product files'>Product Files</Form.Label>
                <div className='col-span-2 flex items-start gap-2'>
                  :{' '}
                  <div className='w-full'>
                    {productPurchasedData.productFiles.map((file, index) => (
                      <div
                        key={index}
                        className='border-2 border-dashed border-greyscale-200 rounded-lg p-4 bg-greyscale-50'
                      >
                        <div className='flex items-center gap-3'>
                          <div className='w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center'>
                            <Icons.ContractIcon className='w-6 h-6 text-green-600' />
                          </div>
                          <div className='flex-1'>
                            <p className='text-sm font-medium text-greyscale-10'>{file.name}</p>
                            <p className='text-xs text-greyscale-6'>{file.size}</p>
                          </div>
                          <Button
                            onClick={() => {
                              // Handle file download
                              console.log('Downloading file:', file.name)
                            }}
                            className='btn-outline-greyscale btn-sm'
                            icon={<Icons.Download className='w-4 h-4' />}
                          >
                            Download
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </FormAccordion>
        </Form>
      </CardBorder>
    </div>
  )
}

ProductPurchasedDetailPage.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default ProductPurchasedDetailPage
