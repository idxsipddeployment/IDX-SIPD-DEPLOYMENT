import { Icons } from '@/components/ui/icons'

const InvoiceRecap = () => {
  return (
    <div className='bg-white rounded-xl p-6 shadow-sm'>
      <div className='flex items-center gap-2 mb-6'>
        <Icons.BarLineChartIcon className='w-5 h-5 text-brand' />
        <h2 className='text-xl font-semibold text-greyscale-10'>Invoice Recap</h2>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
        {/* Remaining Security Deposit */}
        <div className='bg-green-50 border border-green-200 rounded-lg p-4'>
          <div className='flex items-center justify-between mb-2'>
            <h3 className='text-sm font-medium text-green-800'>Remaining Security Deposit</h3>
          </div>
          <p className='text-2xl font-semibold text-green-900'>IDR 8.200.000</p>
        </div>

        {/* Invoice Issued */}
        <div className='bg-white border border-greyscale-200 rounded-lg p-4'>
          <div className='flex items-center justify-between mb-2'>
            <h3 className='text-sm font-medium text-greyscale-800'>Invoice Issued</h3>
          </div>
          <p className='text-2xl font-semibold text-greyscale-900'>IDR 18.300.000</p>
        </div>

        {/* Outstanding Invoice */}
        <div className='bg-red-50 border border-red-200 rounded-lg p-4 relative'>
          <div className='flex items-center justify-between mb-2'>
            <h3 className='text-sm font-medium text-red-800'>Outstanding Invoice</h3>
            <div className='flex items-center gap-1'>
              <Icons.Calendar className='w-4 h-4 text-red-600' />
              <span className='text-xs text-red-600'>June</span>
            </div>
          </div>
          <p className='text-2xl font-semibold text-red-900'>IDR 4.100.000</p>
        </div>
      </div>
    </div>
  )
}

export default InvoiceRecap
