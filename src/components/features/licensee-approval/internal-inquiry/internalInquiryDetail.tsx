import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Icons } from '@/components/ui/icons'
import Form from '@/components/ui/form'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import { Button } from '@/components/ui/button/button'
import Badge from '@/components/ui/badge'
import DetailCard from '@/components/ui/common/detailCard'
import DeclineDialog from '@/components/ui/dialog/declineDialog'
import ApproveAlertDialog from '@/components/ui/dialog/approveAlertDialog'

interface InternalInquiryDetailData {
  ticketNumber: string
  picName: string
  role: string
  division: string
  email: string
  approvalEmail: string
  submitDate: string
  submitTime: string
  messages: string
  picIdx: string
}

interface InternalInquiryDetailProps {
  data?: InternalInquiryDetailData
  onApprove?: () => void
  onDecline?: () => void
}

const DUMMY_DATA: InternalInquiryDetailData = {
  ticketNumber: '#0124',
  picName: 'Edi Rahmadi',
  role: 'Kepala Divisi',
  division: 'Bisnis',
  email: 'edi@bca.co.id',
  approvalEmail: 'ramadhan@idx.co.id',
  submitDate: '09 August 2024',
  submitTime: '12:40:28',
  messages: 'Waiting approval from data division',
  picIdx: 'Ananda Budi',
}

const InternalInquiryDetail = ({ data = DUMMY_DATA, onApprove, onDecline }: InternalInquiryDetailProps) => {
  const [openApprove, setOpenApprove] = useState(false)
  const [openDecline, setOpenDecline] = useState(false)

  const form = useForm({
    defaultValues: {
      ticketNumber: data.ticketNumber,
      picName: data.picName,
      role: data.role,
      division: data.division,
      email: data.email,
      approvalEmail: data.approvalEmail,
      submitDate: data.submitDate,
      submitTime: data.submitTime,
      messages: data.messages,
      picIdx: data.picIdx,
    },
  })

  const handleApprove = () => {
    // langsung approve, jangan setOpenApprove(false)
    // handle approve logic here
    onApprove?.()
  }

  const handleDecline = (data: { notes: string }) => {
    setOpenDecline(false)
    // handle decline logic here
    onDecline?.()
  }

  return (
    <DetailCard
      title='Internal Inquiry Details'
      icon={<Icons.ContractIcon className='text-brand size-5' />}
      badge={<Badge status='need-approval'>Need Approval</Badge>}
    >
      <Form form={form} onSave={() => {}}>
        <FormAccordion title='Internal Inquiry Information'>
          <div className='flex flex-col gap-4'>
            {/* Ticket Number */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Unique identifier for tracking internal inquiry'>Ticket Number</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                : <Form.Input name='ticketNumber' disabled className='w-full' />
              </div>
            </div>

            {/* PIC Name */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Name of the Person in Charge'>PIC Name</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                : <Form.Input name='picName' disabled className='w-full' />
              </div>
            </div>

            {/* Role */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Job role or position of the PIC'>Role</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                : <Form.Input name='role' disabled className='w-full' />
              </div>
            </div>

            {/* Division */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Department or division of the PIC'>Division</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                : <Form.Input name='division' disabled className='w-full' />
              </div>
            </div>

            {/* Email */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Email address for communication'>Email</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                : <Form.Input name='email' disabled className='w-full' />
              </div>
            </div>

            {/* Approval Email */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Email address for approval notifications'>Approval Email</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                : <Form.Input name='approvalEmail' disabled className='w-full' />
              </div>
            </div>

            {/* Submit Date */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Date and time when the inquiry was submitted'>Submit Date</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :
                <div className='flex items-center gap-2 w-full'>
                  <Form.Calendar name='submitDate' disabled className='flex-1' />
                  <Form.Time name='submitTime' disabled className='flex-1' />
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className='grid grid-cols-3 gap-4 items-start'>
              <Form.Label tooltip='Inquiry message or description'>Messages</Form.Label>
              <div className='col-span-2 flex items-start gap-2'>
                : <Form.Textarea name='messages' disabled className='w-full' rows={3} />
              </div>
            </div>

            {/* PIC IDX */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Person in Charge from IDX team'>PIC IDX</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                : <Form.Input name='picIdx' disabled className='w-full' />
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className='flex items-center justify-center gap-3 mt-8'>
            <Button
              type='button'
              className='w-full max-w-64 btn-outline-red btn-sm'
              onClick={() => setOpenDecline(true)}
            >
              Decline
            </Button>
            <Button type='button' className='w-full max-w-64 btn-green btn-sm' onClick={() => setOpenApprove(true)}>
              Approve
            </Button>
          </div>

          {/* Dialogs */}
          <DeclineDialog
            isOpen={openDecline}
            onClose={() => setOpenDecline(false)}
            onDecline={handleDecline}
            title='Declined Internal Inquiry'
            description='Are you sure you want to declined this internal inquiry? This action cannot be undone.'
          />
          <ApproveAlertDialog
            open={openApprove}
            onOpenChange={setOpenApprove}
            onApprove={handleApprove}
            confirmTitle='Approve Internal Inquiry'
            confirmDesc='Are you sure you want to approve this internal inquiry?'
            approveText='Approve'
            cancelText='Cancel'
            successTitle='Success - Approved'
            successDesc='Internal inquiry has been approved successfully'
          />
        </FormAccordion>
      </Form>
    </DetailCard>
  )
}

export default InternalInquiryDetail
