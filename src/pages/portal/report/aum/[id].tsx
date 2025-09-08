import { useRouter } from 'next/router'
import { useForm } from 'react-hook-form'
import { useState } from 'react'
import Dashboard from '@/components/ui/layout/portalDashboard'
import CardBorder from '@/components/ui/card/cardBorder'
import Form from '@/components/ui/form'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import { Icons } from '@/components/ui/icons'
import { Button } from '@/components/ui/button/button'
import { AUMLogTable } from '@/components/features/portal/report/aum'
import { AUM_DETAIL } from '@/CONSTANT/DATA/AUM'
import Badge from '@/components/ui/badge'

const Page = () => {
  const router = useRouter()
  const { id } = router.query
  const [isCorrectionMode, setIsCorrectionMode] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // In real app, fetch data based on id
  const data = AUM_DETAIL

  const form = useForm({
    defaultValues: {
      indexName: data.indexName,
      periodMonth: 'March',
      periodYear: '2025',
      inputDate: data.inputDate,
      inputTime: data.inputTime,
    },
  })

  const handleCorrection = () => {
    setIsCorrectionMode(true)
  }

  const handleCancelCorrection = () => {
    setIsCorrectionMode(false)
    // Reset form to original values
    form.reset({
      indexName: data.indexName,
      periodMonth: 'March',
      periodYear: '2025',
      inputDate: data.inputDate,
      inputTime: data.inputTime,
    })
  }

  const handleSaveCorrection = async (formData: any) => {
    setIsSubmitting(true)
    try {
      console.log('Saving correction:', formData)
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))
      alert('Correction saved successfully!')
      setIsCorrectionMode(false)
    } catch (error) {
      console.error('Error saving correction:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      {/* Breadcrumb */}
      <div className='mb-4 text-sm text-greyscale-6'>
        <span>Report</span> / <span>Assets Under Management</span> / <span>March</span>
      </div>

      {/* Assets Under Management Information Card */}
      <CardBorder className='w-full flex flex-col gap-6 bg-greyscale-0 mb-8'>
        {/* Header */}
        <div className='w-full flex items-center justify-between'>
          <div className='flex items-center gap-2'>
            <Icons.ContractIcon className='w-5 h-5 text-brand' />
            <div className='plabs-title-medium-16 text-greyscale-10'>Invoice Details</div>
            <Badge status='done'>Done</Badge>
          </div>
          {!isCorrectionMode ? (
            <Button
              onClick={handleCorrection}
              className='btn-outline-brand btn-sm'
              icon={<Icons.Edit className='w-4 h-4' />}
            >
              Correction
            </Button>
          ) : (
            <div className='flex items-center gap-2'>
              <Button onClick={handleCancelCorrection} className='btn-outline-greyscale btn-sm' disabled={isSubmitting}>
                Cancel
              </Button>
              <Button
                onClick={() => form.handleSubmit(handleSaveCorrection)()}
                className='btn-brand btn-sm'
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Saving...' : 'Save Changes'}
              </Button>
            </div>
          )}
        </div>

        <Form form={form} onSave={handleSaveCorrection}>
          <FormAccordion title='Assets Under Management Information'>
            <div className='flex flex-col gap-4'>
              {/* Index License Name */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Name of the index license'>Index License Name</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='indexName' disabled={!isCorrectionMode} className={`w-full`} />
                </div>
              </div>

              {/* Period Cycle */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Reporting period cycle'>Period Cycle</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  :
                  <div className='flex items-center gap-2 w-full'>
                    <Form.Input name='periodMonth' disabled={!isCorrectionMode} className={`flex-1`} />
                    <Form.Input name='periodYear' disabled={!isCorrectionMode} className={`flex-1`} />
                  </div>
                </div>
              </div>

              {/* Input Date */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Date and time of input'>Input Date</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  :
                  <div className='flex items-center gap-2 w-full'>
                    <Form.Calendar name='inputDate' placeholder='Select Date' className='flex-1' disabled={!isCorrectionMode} />
                    <Form.Time name='inputTime' placeholder='Select Time' className='flex-1' disabled={!isCorrectionMode} />
                  </div>
                </div>
              </div>

              {/* Product Breakdown Table */}
              <div className='mt-6'>
                <div className='overflow-x-auto'>
                  <table className='w-full border-collapse border border-greyscale-3'>
                    <thead>
                      <tr className='bg-greyscale-1'>
                        <th className='border border-greyscale-3 p-3 text-left plabs-body-medium-14'>
                          Index Classification
                        </th>
                        <th className='border border-greyscale-3 p-3 text-right plabs-body-medium-14'>
                          Assets Under Management
                        </th>
                        <th className='border border-greyscale-3 p-3 text-center plabs-body-medium-14'>Tier</th>
                        <th className='border border-greyscale-3 p-3 text-center plabs-body-medium-14'>bps</th>
                        <th className='border border-greyscale-3 p-3 text-right plabs-body-medium-14'>Price</th>
                        <th className='border border-greyscale-3 p-3 text-right plabs-body-medium-14'>Total Price</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.products.map((product, index) => (
                        <tr key={index}>
                          <td className='border border-greyscale-3 p-3 plabs-body-regular-14'>
                            {product.indexClassification}
                          </td>
                          <td className='border border-greyscale-3 p-3 text-right plabs-body-regular-14'>
                            {product.aum}
                          </td>
                          <td className='border border-greyscale-3 p-3 text-center plabs-body-regular-14'>
                            {product.tier}
                          </td>
                          <td className='border border-greyscale-3 p-3 text-center plabs-body-regular-14'>
                            {product.bps}
                          </td>
                          <td className='border border-greyscale-3 p-3 text-right plabs-body-regular-14'>
                            {product.price}
                          </td>
                          <td className='border border-greyscale-3 p-3 text-right plabs-body-regular-14'>
                            {product.totalPrice}
                          </td>
                        </tr>
                      ))}
                      <tr className='bg-greyscale-1'>
                        <td colSpan={5} className='border border-greyscale-3 p-3 text-right plabs-body-medium-14'>
                          Subtotal
                        </td>
                        <td className='border border-greyscale-3 p-3 text-right plabs-body-medium-14'>
                          {data.subtotal}
                        </td>
                      </tr>
                      <tr>
                        <td colSpan={5} className='border border-greyscale-3 p-3 text-right plabs-body-regular-14'>
                          PPn
                        </td>
                        <td className='border border-greyscale-3 p-3 text-right plabs-body-regular-14'>{data.tax}</td>
                      </tr>
                      <tr className='bg-greyscale-1'>
                        <td colSpan={5} className='border border-greyscale-3 p-3 text-right plabs-body-medium-14'>
                          Total
                        </td>
                        <td className='border border-greyscale-3 p-3 text-right plabs-body-medium-14'>{data.total}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </FormAccordion>
        </Form>
      </CardBorder>

      {/* Unit of Count Log Table */}
      <div>
        <AUMLogTable />
      </div>
    </>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
