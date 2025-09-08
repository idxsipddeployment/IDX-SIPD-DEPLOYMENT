import { useRouter } from 'next/router'
import { useForm } from 'react-hook-form'
import { useState } from 'react'
import Dashboard from '@/components/ui/layout/portalDashboard'
import CardBorder from '@/components/ui/card/cardBorder'
import Form from '@/components/ui/form'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import { Icons } from '@/components/ui/icons'
import { Button } from '@/components/ui/button/button'
import { AUMFormData, AUM_FORM_OPTIONS } from '@/CONSTANT/DATA/AUM'

const Page = () => {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const form = useForm<AUMFormData>({
    defaultValues: {
      indexName: 'IDX LQ45',
      periodMonth: 'January',
      periodYear: '2025',
      funds: {
        fundClassB: {
          indexClassification: 'RD',
          aum: 24000000000,
        },
        liquidflexFund: {
          indexClassification: 'RD',
          aum: 24000000000,
        },
      },
    },
  })

  const handleSubmit = async (data: AUMFormData) => {
    setIsSubmitting(true)
    try {
      console.log('AUM submission data:', data)
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))
      alert('Assets Under Management submitted successfully!')
      router.push('/portal/report/aum')
    } catch (error) {
      console.error('Error submitting AUM:', error)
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
          <div className='plabs-title-medium-16 text-greyscale-10'>Assets Under Management</div>
        </div>
        <Button onClick={() => router.push('/portal/report/aum')} className='btn-brand btn-sm' disabled={isSubmitting}>
          Submit AUM
        </Button>
      </div>

      {/* Form */}
      <Form form={form} onSave={handleSubmit}>
        <FormAccordion title='Assets Under Management Information'>
          <div className='flex flex-col gap-4'>
            {/* Index License Name */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Name of the index license'>Index License Name</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                : <Form.Input name='indexName' disabled className='w-full' />
              </div>
            </div>

            {/* Period Cycle */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Reporting period cycle'>Period Cycle</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :
                <div className='flex items-center gap-2 w-full'>
                  <Form.Select name='periodMonth' options={AUM_FORM_OPTIONS.periods} className='flex-1' />
                  <Form.Select name='periodYear' options={AUM_FORM_OPTIONS.years} className='flex-1' />
                </div>
              </div>
            </div>

            {/* Liquidflex Fund Class B Section */}
            <div className='mt-6 mb-4'>
              <div className='plabs-title-medium-16 text-brand'>Liquidflex Fund Class B</div>
            </div>

            {/* Index Classification for Fund Class B */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Index classification for the fund'>Index Classification</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                : <Form.Input name='funds.fundClassB.indexClassification' disabled className='w-full' />
              </div>
            </div>

            {/* Assets Under Management for Fund Class B */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Total assets under management'>Assets Under Management</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :
                <div className='flex items-center gap-2 w-full'>
                  <span className='text-greyscale-8'>IDR</span>
                  <Form.Input name='funds.fundClassB.aum' type='number' className='flex-1' />
                </div>
              </div>
            </div>

            {/* Liquidflex Fund Section */}
            <div className='mt-6 mb-4'>
              <div className='plabs-title-medium-16 text-brand'>Liquidflex Fund</div>
            </div>

            {/* Index Classification for Liquidflex Fund */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Index classification for the fund'>Index Classification</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                : <Form.Input name='funds.liquidflexFund.indexClassification' disabled className='w-full' />
              </div>
            </div>

            {/* Assets Under Management for Liquidflex Fund */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Total assets under management'>Assets Under Management</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :
                <div className='flex items-center gap-2 w-full'>
                  <span className='text-greyscale-8'>IDR</span>
                  <Form.Input name='funds.liquidflexFund.aum' type='number' className='flex-1' />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className='flex items-center justify-center mt-6'>
              <Form.Button type='submit' className='w-full max-w-40 btn-brand btn-sm' disabled={isSubmitting}>
                {isSubmitting ? 'Submitting...' : 'Submit AUM'}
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
