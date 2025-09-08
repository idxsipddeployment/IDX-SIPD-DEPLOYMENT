import { useRouter } from 'next/router'
import { useForm } from 'react-hook-form'
import Dashboard from '@/components/ui/layout/portalDashboard'
import CardBorder from '@/components/ui/card/cardBorder'
import Form from '@/components/ui/form'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import { Icons } from '@/components/ui/icons'
import { InquiryLogTable } from '@/components/features/portal/record/approval'
import { SAMPLE_APPROVAL_DETAIL } from '@/CONSTANT/DATA/APPROVAL'
import Badge from '@/components/ui/badge'

interface ApprovalDetailFormData {
  ticketNumber: string
  company: string
  approvalType: string
  picName: string
  position: string
  picPhoneNumber: string
  email: string
  period: string
  dataSource: string
  submitDate: string
  submitTime: string
  letterOfRequest: File | null
  approvalApplicationForm: File | null
  picIdx: string
  letterOfApprovalNumber: string
  letterOfApproval: File | null
  approvedDate: string
  approvedTime: string
}

const Page = () => {
  const router = useRouter()
  const { id } = router.query

  const form = useForm<ApprovalDetailFormData>({
    defaultValues: {
      ticketNumber: SAMPLE_APPROVAL_DETAIL.ticketNumber,
      company: SAMPLE_APPROVAL_DETAIL.company,
      approvalType: SAMPLE_APPROVAL_DETAIL.approvalType,
      picName: SAMPLE_APPROVAL_DETAIL.picName,
      position: SAMPLE_APPROVAL_DETAIL.position,
      picPhoneNumber: SAMPLE_APPROVAL_DETAIL.picPhoneNumber,
      email: SAMPLE_APPROVAL_DETAIL.email,
      period: SAMPLE_APPROVAL_DETAIL.period,
      dataSource: SAMPLE_APPROVAL_DETAIL.dataSource,
      submitDate: SAMPLE_APPROVAL_DETAIL.submitDate,
      submitTime: SAMPLE_APPROVAL_DETAIL.submitTime,
      letterOfRequest: null,
      approvalApplicationForm: null,
      picIdx: SAMPLE_APPROVAL_DETAIL.picIdx,
      letterOfApprovalNumber: SAMPLE_APPROVAL_DETAIL.letterOfApprovalNumber,
      letterOfApproval: null,
      approvedDate: SAMPLE_APPROVAL_DETAIL.approvedDate,
      approvedTime: SAMPLE_APPROVAL_DETAIL.approvedTime,
    },
  })

  const handleSubmit = (data: ApprovalDetailFormData) => {
    console.log('Approval detail data:', data)
  }

  return (
    <>
      <CardBorder className='w-full flex flex-col gap-6 bg-greyscale-0 mb-6'>
        {/* Header */}
        <div className='w-full flex items-center justify-between'>
          <div className='flex items-center gap-2'>
            <Icons.ContractIcon className='w-5 h-5 text-brand' />
            <div className='flex items-center gap-2'>
              <div className='plabs-title-medium-16 text-greyscale-10'>Approval Details</div>
              <Badge variant='success'>Approved</Badge>
            </div>
          </div>
        </div>

        {/* Approval Information */}
        <Form form={form} onSave={handleSubmit} className='mb-8'>
          <FormAccordion title='Approval Information'>
            <div className='flex flex-col gap-4'>
              {/* Ticket Number */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Unique ticket number for this approval'>Ticket Number</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='ticketNumber' disabled className='bg-greyscale-2 w-full' />
                </div>
              </div>

              {/* Company */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Company name'>Company</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='company' disabled className='bg-greyscale-2 w-full' />
                </div>
              </div>

              {/* Approval Type */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Type of approval requested'>Approval Type</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='approvalType' disabled className='bg-greyscale-2 w-full' />
                </div>
              </div>

              {/* PIC Name */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Person in charge name'>PIC Name</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='picName' disabled className='bg-greyscale-2 w-full' />
                </div>
              </div>

              {/* Position */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Position of the person in charge'>Position</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='position' disabled className='bg-greyscale-2 w-full' />
                </div>
              </div>

              {/* PIC Phone Number */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Phone number of the person in charge'>PIC Phone Number</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='picPhoneNumber' disabled className='bg-greyscale-2 w-full' />
                </div>
              </div>

              {/* Email */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Email address'>Email</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='email' disabled className='bg-greyscale-2 w-full' />
                </div>
              </div>

              {/* Period */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Approval period'>Period</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='period' disabled className='bg-greyscale-2 w-full' />
                </div>
              </div>

              {/* Data Source */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Source of the data'>Data Source</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='dataSource' disabled className='bg-greyscale-2 w-full' />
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

              {/* Letter of Request */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Letter of request document'>Letter of Request</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Upload name='letterOfRequest' maxSize={5 * 1024 * 1024} className='w-full' />
                </div>
              </div>

              {/* PIC IDX */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='IDX person in charge'>PIC IDX</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='picIdx' disabled className='bg-greyscale-2 w-full' />
                </div>
              </div>

              {/* Approval Application Form */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Approval application form document'>Approval Application Form</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Upload name='approvalApplicationForm' maxSize={5 * 1024 * 1024} className='w-full' />
                </div>
              </div>

              {/* Letter of Approval Number */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Letter of approval number'>Letter of Approval Number</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='letterOfApprovalNumber' disabled className='bg-greyscale-2 w-full' />
                </div>
              </div>

              {/* Letter of Approval */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Letter of approval document'>Letter of Approval</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Upload name='letterOfApproval' maxSize={5 * 1024 * 1024} className='w-full' />
                </div>
              </div>

              {/* Approved Date */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Date and time of approval'>Approved Date</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Calendar name='approvedDate' placeholder='Select Date' className='w-full' disabled />
                  <Form.Time name='approvedTime' placeholder='Select Time' className='min-w-[80px]' disabled />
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
