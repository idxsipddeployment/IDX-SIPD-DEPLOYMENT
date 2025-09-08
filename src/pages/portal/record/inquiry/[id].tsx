import { useRouter } from 'next/router'
import { useForm } from 'react-hook-form'
import { useEffect } from 'react'
import Dashboard from '@/components/ui/layout/portalDashboard'
import CardBorder from '@/components/ui/card/cardBorder'
import Form from '@/components/ui/form'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import Badge from '@/components/ui/badge'
import { Icons } from '@/components/ui/icons'
import { InquiryLogTable } from '@/components/features/portal/record/inquiry'
import { SAMPLE_INQUIRY_DETAIL } from '@/CONSTANT/DATA/INQUIRY'

interface InquiryDetailFormData {
  ticketNumber: string
  name: string
  company: string
  domicile: string
  domicileCountry: string
  email: string
  messages: string
  picIdx: string
  submitDate: string
  submitTime: string
  completeDate: string
  completeTime: string
}

const Page = () => {
  const router = useRouter()
  const { id } = router.query

  const form = useForm<InquiryDetailFormData>({
    defaultValues: {
      ticketNumber: '',
      name: '',
      company: '',
      domicile: '',
      domicileCountry: '',
      email: '',
      messages: '',
      picIdx: '',
      submitDate: '',
      submitTime: '',
      completeDate: '',
      completeTime: '',
    },
  })

  useEffect(() => {
    // Simulate fetching data by ID
    const detailData = SAMPLE_INQUIRY_DETAIL
    form.reset({
      ticketNumber: detailData.ticketNumber,
      name: detailData.name,
      company: detailData.company,
      domicile: detailData.domicile,
      domicileCountry: detailData.domicileCountry || '',
      email: detailData.email,
      messages: detailData.messages,
      picIdx: detailData.picIdx,
      submitDate: detailData.submitDate,
      submitTime: detailData.submitTime,
      completeDate: detailData.completeDate,
      completeTime: detailData.completeTime,
    })
  }, [form, id])

  const handleSubmit = async (data: InquiryDetailFormData) => {
    console.log('Inquiry detail data:', data)
  }

  return (
    <>
      <CardBorder className='w-full flex flex-col gap-6 bg-greyscale-0 mb-6'>
        {/* Header */}
        <div className='w-full flex items-center justify-between'>
          <div className='flex items-center gap-2'>
            <Icons.InfoIcon className='w-5 h-5 text-brand' />
            <div className='flex items-center gap-2'>
              <div className='plabs-title-medium-16 text-greyscale-10'>Inquiry Details</div>
              <Badge variant='success'>Completed</Badge>
            </div>
          </div>
        </div>

        {/* Inquiry Information */}
        <Form form={form} onSave={handleSubmit} className='mb-8'>
          <FormAccordion title='Inquiry Information'>
            <div className='flex flex-col gap-4'>
              {/* Ticket Number */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Unique ticket number for this inquiry'>Ticket Number</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='ticketNumber' disabled className='bg-greyscale-2 w-full' />
                </div>
              </div>

              {/* Name */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Inquirer name'>Name</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='name' disabled className='bg-greyscale-2 w-full' />
                </div>
              </div>

              {/* Company */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Company name'>Company</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='company' disabled className='bg-greyscale-2 w-full' />
                </div>
              </div>

              {/* Domicile */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Company domicile location'>Domicile</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='domicile' disabled className='bg-greyscale-2 w-full' />
                  <Form.Input name='domicileCountry' disabled className='bg-greyscale-2 w-full' />
                </div>
              </div>

              {/* Email */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Email address'>Email</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='email' disabled className='bg-greyscale-2 w-full' />
                </div>
              </div>

              {/* Messages */}
              <div className='grid grid-cols-3 gap-4 items-start'>
                <Form.Label tooltip='Inquiry message content' className='pt-2'>
                  Messages
                </Form.Label>
                <div className='col-span-2 flex items-start gap-2'>
                  : <Form.Textarea name='messages' disabled className='bg-greyscale-2 w-full min-h-[80px]' />
                </div>
              </div>

              {/* PIC IDX */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='IDX person in charge'>PIC IDX</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='picIdx' disabled className='bg-greyscale-2 w-full' />
                </div>
              </div>

              {/* Submit Date */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Date and time of submission'>Submit Date</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Calendar name='submitDate' placeholder='Select Date' className='w-full' disabled />
                  <Form.Time name='submitTime' placeholder='Select Time' className='min-w-[80px]' disabled />
                </div>
              </div>

              {/* Complete Date */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Date and time of completion'>Complete Date</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Calendar name='completeDate' placeholder='Select Date' className='w-full' disabled />
                  <Form.Time name='completeTime' placeholder='Select Time' className='min-w-[80px]' disabled />
                </div>
              </div>
            </div>
          </FormAccordion>
        </Form>
      </CardBorder>

      {/* Inquiry Log Table */}
      <div>
        <InquiryLogTable />
      </div>
    </>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
