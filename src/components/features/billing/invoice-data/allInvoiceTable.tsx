import { Icons } from '@/components/ui/icons'
import UnmatchedInvoiceTable from './unmatchedInvoiceTable'
import MatchedInvoiceTable from './matchedInvoiceTable'

interface AllInvoiceTableProps {
  isLoading?: boolean
}

const AllInvoiceTable = ({ isLoading = false }: AllInvoiceTableProps) => {
  const handleUpdateToFinance = (selectedIds: number[]) => {
    console.log('Update to finance:', selectedIds)
    // Handle update to finance logic here
  }

  const handleApproveInvoice = (selectedIds: number[]) => {
    console.log('Approve invoice:', selectedIds)
    // Handle approve invoice logic here
  }

  if (isLoading) {
    return (
      <div className='w-full bg-white rounded-lg border border-gray-200'>
        <div className='p-6 border-b border-gray-200'>
          <div className='flex items-center gap-3'>
            <Icons.BillingIcon className='text-brand size-5' />
            <span className='text-lg font-semibold text-gray-900'>All Invoice</span>
          </div>
        </div>
        <div className='p-6 flex items-center justify-center'>
          <div className='animate-spin rounded-full h-8 w-8 border-b-2 border-brand'></div>
        </div>
      </div>
    )
  }

  return (
    <div className='w-full h-full space-y-6'>
      <div className='space-y-6'>
        {/* Unmatched Invoice */}
        <UnmatchedInvoiceTable onUpdateToFinance={handleUpdateToFinance} />

        {/* Matched Invoice */}
        <MatchedInvoiceTable onApproveInvoice={handleApproveInvoice} />
      </div>
    </div>
  )
}

export default AllInvoiceTable
