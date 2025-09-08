import CardBorder from '@/components/ui/card/cardBorder'
import { Icons } from '@/components/ui/icons'

const SecurityDepositCard = () => {
  return (
    <CardBorder className='w-full space-y-6 bg-greyscale-0 mb-8'>
      {/* Header */}
      <div className='flex items-center gap-2 mb-4'>
        <Icons.BarLineChartIcon className='w-5 h-5 text-brand' />
        <h3 className='plabs-title-medium-16 text-greyscale-10'>Invoice Recap</h3>
      </div>

      {/* Content */}
      <div className='grid grid-cols-3 gap-4'>
        {/* Remaining Security Deposit */}
        <div className='p-4 bg-green-50 border border-green-600 rounded-lg'>
          <div className='plabs-body-medium-14 text-green-700 mb-2'>Remaining Security Deposit</div>
          <div className='plabs-title-medium-20 text-green-700'>IDR 8.200.000</div>
        </div>

        {/* Invoice Issued */}
        <div className='p-4 bg-white border border-blue-600 rounded-lg'>
          <div className='plabs-body-medium-14 text-blue-700 mb-2'>Invoice Issued</div>
          <div className='plabs-title-medium-20 text-blue-700'>IDR 18.300.000</div>
        </div>

        {/* Outstanding Invoice */}
        <div className='p-4 bg-red-50 border border-red-600 rounded-lg'>
          <div className='plabs-body-medium-14 text-red-700 mb-2'>Outstanding Invoice</div>
          <div className='plabs-title-medium-20 text-red-700'>IDR 4.100.000</div>
        </div>
      </div>
    </CardBorder>
  )
}

export default SecurityDepositCard
