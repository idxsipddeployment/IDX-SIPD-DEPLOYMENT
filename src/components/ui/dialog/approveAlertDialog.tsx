import { useState } from 'react'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/dialog/alert-dialog'
import { Button } from '@/components/ui/button/button'

interface ApproveAlertDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onApprove: () => void
  confirmTitle?: string
  confirmDesc?: string
  approveText?: string
  cancelText?: string
  successTitle?: string
  successDesc?: string
}

const ApproveAlertDialog = ({
  open,
  onOpenChange,
  onApprove,
  confirmTitle = 'Approve Product',
  confirmDesc = 'Are you sure you want to approve this product?',
  approveText = 'Approve',
  cancelText = 'Cancel',
  successTitle = 'Success - Approved',
  successDesc = 'Data has been approved successfully',
}: ApproveAlertDialogProps) => {
  const [showSuccess, setShowSuccess] = useState(false)

  // Show success modal, tapi jangan tutup dialog approve
  const handleApprove = () => {
    setShowSuccess(true)
    onApprove()

    // Auto-close setelah 2 detik
    setTimeout(() => {
      setShowSuccess(false)
      onOpenChange(false)
    }, 1000)
  }

  // Tutup success modal dan dialog approve
  const handleCloseSuccess = () => {
    setShowSuccess(false)
    onOpenChange(false)
  }

  return (
    <>
      <AlertDialog open={open && !showSuccess} onOpenChange={onOpenChange}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{confirmTitle}</AlertDialogTitle>
            <AlertDialogDescription>{confirmDesc}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel asChild>
              <Button className='btn-outline-brand'>{cancelText}</Button>
            </AlertDialogCancel>
            <AlertDialogAction asChild>
              <Button className='btn-green' onClick={handleApprove}>
                {approveText}
              </Button>
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <AlertDialog open={showSuccess} onOpenChange={handleCloseSuccess}>
        <AlertDialogContent>
          <div className='flex flex-col items-center justify-center py-8'>
            <div className='w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4'>
              <svg width='40' height='40' viewBox='0 0 40 40' fill='none'>
                <circle cx='20' cy='20' r='20' fill='#B6F2D6' />
                <path
                  d='M13 21.5L18 26.5L28 16.5'
                  stroke='#009B4C'
                  strokeWidth='2.5'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
              </svg>
            </div>
            <div className='plabs-title-medium-18 text-greyscale-10 mb-2'>{successTitle}</div>
            <div className='text-greyscale-7'>{successDesc}</div>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}

export default ApproveAlertDialog
