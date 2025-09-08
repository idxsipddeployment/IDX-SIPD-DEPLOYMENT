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

interface ApprovalRecordDetailData {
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
  letterOfRequest: string
  approvalApplicationForm: string
  picIdx: string
  letterOfApprovalNumber: string
  letterOfApproval: string
}

interface ApprovalRecordDetailProps {
  data?: ApprovalRecordDetailData
  onApprove?: () => void
  onDecline?: () => void
}

const DUMMY_DATA: ApprovalRecordDetailData = {
  ticketNumber: '#0124',
  company: 'PT Bank Central Asia TBK',
  approvalType: 'Data Display on Website',
  picName: 'Edi Rahmadi',
  position: 'Kepala Divisi',
  picPhoneNumber: '+6281234567890',
  email: 'edi@bca.co.id',
  period: '1 Januari 2025 - 1 Januari 2026',
  dataSource: 'PT RTI Infokom',
  submitDate: '09 August 2024',
  submitTime: '12:40:28',
  letterOfRequest: 'AF approval.pdf',
  approvalApplicationForm: 'AF approval.pdf',
  picIdx: 'Ananda Budi',
  letterOfApprovalNumber: 'S-06972/BEI.LDT/09-2024',
  letterOfApproval: 'Letter of Approval.pdf',
}

const ApprovalRecordDetail = ({ data = DUMMY_DATA, onApprove, onDecline }: ApprovalRecordDetailProps) => {
  const [openApprove, setOpenApprove] = useState(false)
  const [openDecline, setOpenDecline] = useState(false)

  const form = useForm({
    defaultValues: {
      ticketNumber: data.ticketNumber,
      company: data.company,
      approvalType: data.approvalType,
      picName: data.picName,
      position: data.position,
      picPhoneNumber: data.picPhoneNumber,
      email: data.email,
      period: data.period,
      dataSource: data.dataSource,
      submitDate: data.submitDate,
      submitTime: data.submitTime,
      letterOfRequest: data.letterOfRequest,
      approvalApplicationForm: data.approvalApplicationForm,
      picIdx: data.picIdx,
      letterOfApprovalNumber: data.letterOfApprovalNumber,
      letterOfApproval: data.letterOfApproval,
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
      title='Approval Details'
      icon={<Icons.ContractIcon className='text-brand size-5' />}
      badge={<Badge status='need-approval'>Need Approval</Badge>}
    >
      <Form form={form} onSave={() => {}}>
        <FormAccordion title='Approval Information'>
          <div className='flex flex-col gap-4'>
            {/* Ticket Number */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Unique identifier for tracking approval requests'>Ticket Number</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                : <Form.Input name='ticketNumber' disabled className='w-full' />
              </div>
            </div>

            {/* Company */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Name of the company requesting approval'>Company</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                : <Form.Input name='company' disabled className='w-full' />
              </div>
            </div>

            {/* Approval Type */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Type of approval being requested'>Approval Type</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                : <Form.Input name='approvalType' disabled className='w-full' />
              </div>
            </div>

            {/* PIC Name */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Name of the Person in Charge'>PIC Name</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                : <Form.Input name='picName' disabled className='w-full' />
              </div>
            </div>

            {/* Position */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Job position or role of the PIC'>Position</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                : <Form.Input name='position' disabled className='w-full' />
              </div>
            </div>

            {/* PIC Phone Number */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Contact phone number of the PIC'>PIC Phone Number</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                : <Form.Input name='picPhoneNumber' disabled className='w-full' />
              </div>
            </div>

            {/* Email */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Email address for communication'>Email</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                : <Form.Input name='email' disabled className='w-full' />
              </div>
            </div>

            {/* Period */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Duration period for the approval request'>Period</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                : <Form.Input name='period' disabled className='w-full' />
              </div>
            </div>

            {/* Data Source */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Source of data for the approval request'>Data Source</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                : <Form.Input name='dataSource' disabled className='w-full' />
              </div>
            </div>

            {/* Submit Date */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Date and time when the request was submitted'>Submit Date</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :
                <div className='flex items-center gap-2 w-full'>
                  <Form.Calendar name='submitDate' disabled className='flex-1' />
                  <Form.Time name='submitTime' disabled className='flex-1' />
                </div>
              </div>
            </div>

            {/* Letter of Request */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Official letter requesting approval'>Letter of Request</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                : <Form.Upload name='letterOfRequest' disabled maxSize={5 * 1024 * 1024} className='w-full' />
              </div>
            </div>

            {/* PIC IDX */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Person in Charge from IDX team'>PIC IDX</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                : <Form.Input name='picIdx' disabled className='w-full' />
              </div>
            </div>

            {/* Approval Application Form */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Application form for approval process'>Approval Application Form</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                : <Form.Upload name='approvalApplicationForm' disabled maxSize={5 * 1024 * 1024} className='w-full' />
              </div>
            </div>

            {/* Letter of Approval Number */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Reference number for the approval letter'>Letter of Approval Number</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                : <Form.Input name='letterOfApprovalNumber' disabled className='w-full' />
              </div>
            </div>

            {/* Letter of Approval */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Official approval letter document'>Letter of Approval</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                : <Form.Upload name='letterOfApproval' disabled maxSize={5 * 1024 * 1024} className='w-full' />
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
            title='Declined Approval Record'
            description='Are you sure you want to declined this approval record? This action cannot be undone.'
          />
          <ApproveAlertDialog
            open={openApprove}
            onOpenChange={setOpenApprove}
            onApprove={handleApprove}
            confirmTitle='Approve Approval Record'
            confirmDesc='Are you sure you want to approve this approval record?'
            approveText='Approve'
            cancelText='Cancel'
            successTitle='Success - Approved'
            successDesc='Approval record has been approved successfully'
          />
        </FormAccordion>
      </Form>
    </DetailCard>
  )
}

export default ApprovalRecordDetail
