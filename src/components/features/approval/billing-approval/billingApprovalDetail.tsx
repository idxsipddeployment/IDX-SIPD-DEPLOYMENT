import { useState } from 'react'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import { Button } from '@/components/ui/button/button'
import DetailCard from '@/components/ui/common/detailCard'
import { FormPassive, FormPassiveItem } from '@/components/ui/form/passive'
import { Icons } from '@/components/ui/icons'
import DeclineDialog from '@/components/ui/dialog/declineDialog'
import ApproveAlertDialog from '@/components/ui/dialog/approveAlertDialog'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/dialog/alert-dialog'

const BillingApprovalDetail = () => {
  const [openApprove, setOpenApprove] = useState(false)
  const [openDecline, setOpenDecline] = useState(false)

  const handleApprove = () => {
    // langsung approve, jangan setOpenApprove(false)
    // handle approve logic here
  }
  const handleDecline = (data: { notes: string }) => {
    setOpenDecline(false)
    // handle decline logic here
  }

  return (
    <DetailCard title='Invoice Details' icon={<Icons.ContractIcon className='text-brand size-5' />}>
      <FormAccordion title='Invoice Information'>
        <div className='flex flex-col gap-4'>
          <FormPassive label='Period Cycle'>
            <FormPassiveItem>April</FormPassiveItem>
            <FormPassiveItem>2025</FormPassiveItem>
          </FormPassive>
          <FormPassive label='Licensee Code'>
            <FormPassiveItem className='col-span-2'>VL 0234</FormPassiveItem>
          </FormPassive>
          <FormPassive label='Billing Code'>
            <FormPassiveItem className='col-span-2'>BL 0234</FormPassiveItem>
          </FormPassive>
          <FormPassive label='Subscription Date'>
            <FormPassiveItem>09 August 2024</FormPassiveItem>
            <FormPassiveItem>12:40:28</FormPassiveItem>
          </FormPassive>
        </div>
        {/* Invoice Table */}
        <div className='overflow-x-auto mt-6'>
          <table className='min-w-full text-sm border-separate border-spacing-y-2'>
            <thead>
              <tr className='text-left text-gray-500'>
                <th className='px-4 py-2'>No.</th>
                <th className='px-4 py-2'>Product</th>
                <th className='px-4 py-2'>Type</th>
                <th className='px-4 py-2'>Price</th>
                <th className='px-4 py-2'>Quantity</th>
                <th className='px-4 py-2'>Total Price</th>
              </tr>
            </thead>
            <tbody>
              <tr className='bg-white'>
                <td className='px-4 py-2'>1.</td>
                <td className='px-4 py-2'>IDX ITCH Total View</td>
                <td className='px-4 py-2'>License Billing</td>
                <td className='px-4 py-2'>IDR 3.000.000</td>
                <td className='px-4 py-2'>1</td>
                <td className='px-4 py-2'>IDR 3.000.000</td>
              </tr>
              {/* Subtotal */}
              <tr className='bg-gray-50'>
                <td colSpan={5} className='px-4 py-2 text-right font-normal text-gray-500'>
                  Subtotal
                </td>
                <td className='px-4 py-2 font-medium'>IDR 33.000.000</td>
              </tr>
              {/* Ppn */}
              <tr className='bg-gray-50'>
                <td colSpan={5} className='px-4 py-2 text-right font-normal text-gray-500'>
                  Ppn
                </td>
                <td className='px-4 py-2 font-medium'>IDR 3.300.000</td>
              </tr>
              {/* Total */}
              <tr className='bg-gray-100'>
                <td colSpan={5} className='px-4 py-2 text-right font-bold'>
                  Total
                </td>
                <td className='px-4 py-2 font-bold'>IDR 36.300.000</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className='flex items-center justify-center gap-3 mt-8'>
          <Button type='button' className='w-full max-w-64 btn-outline-red btn-sm' onClick={() => setOpenDecline(true)}>
            Decline
          </Button>
          <Button type='button' className='w-full max-w-64 btn-green btn-sm' onClick={() => setOpenApprove(true)}>
            Approve
          </Button>
        </div>
        <DeclineDialog
          isOpen={openDecline}
          onClose={() => setOpenDecline(false)}
          onDecline={handleDecline}
          title='Declined Product'
          description='Are you sure you want to declined this product? This action cannot be undone.'
        />
        <ApproveAlertDialog
          open={openApprove}
          onOpenChange={setOpenApprove}
          onApprove={handleApprove}
          confirmTitle='Approve Product'
          confirmDesc='Are you sure you want to approve this product?'
          approveText='Approve'
          cancelText='Cancel'
          successTitle='Success - Approved'
          successDesc='Data has been approved successfully'
        />
      </FormAccordion>
    </DetailCard>
  )
}

export default BillingApprovalDetail
