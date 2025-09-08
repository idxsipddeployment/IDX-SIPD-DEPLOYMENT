import React from 'react'

interface ProductFeeCardProps {
  title: string
  tables?: Array<{
    title?: string
    rows: Array<{ label: string; value: string }>
  }>
  distributionMethod: string
  buttonLabel?: string
  note?: string
  onSubscribe?: () => void
  contactEmail?: string
}

const ProductFeeCard = ({
  title,
  tables = [],
  distributionMethod,
  buttonLabel = 'Buy Now',
  note,
  onSubscribe,
  contactEmail = 'info@idx.co.id',
}: ProductFeeCardProps) => (
  <div className='bg-[#FCFCFD] border border-[#D0D5DD] rounded-2xl p-4 sm:p-6 lg:p-8 flex flex-col items-center'>
    <h3 className='plabs-headline-semibold-20 sm:plabs-headline-semibold-24 text-[#0A64A2] mb-4 sm:mb-6 w-full text-left'>
      {title}
    </h3>
    {/* Dynamic Tables */}
    {tables.map((table, idx) => (
      <div key={idx} className={`w-full mb-4 sm:mb-6 ${idx > 0 ? 'mt-4' : ''}`}>
        {table.title && (
          <div className='plabs-title-medium-14 sm:plabs-title-medium-16 text-[#A33333] mb-2'>{table.title}</div>
        )}
        <div className='overflow-x-auto'>
          <table className='w-full border-separate border-spacing-0 rounded-xl overflow-hidden min-w-full'>
            <tbody>
              {table.rows.map((row, i) => (
                <tr key={i} className={i < table.rows.length - 1 ? 'border-b border-[#E5E7EB]' : ''}>
                  <td className='plabs-title-bold-12 sm:plabs-title-bold-16 py-2 sm:py-4 px-2 sm:px-4 text-greyscale-10 border border-greyscale-2'>
                    {row.label}
                  </td>
                  <td className='plabs-title-medium-12 sm:plabs-title-medium-16 py-2 sm:py-4 px-2 sm:px-4 text-greyscale-10 text-right border border-greyscale-2 bg-white'>
                    {row.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    ))}
    {/* Distribution Method */}
    <div className='plabs-title-medium-14 sm:plabs-title-medium-16 text-greyscale-8 mb-6 sm:mb-8 text-center w-full'>
      Product Distribution Method : <span className='font-bold text-greyscale-10'>{distributionMethod}</span>
    </div>
    {/* Note */}
    {note && <div className='text-greyscale-8 text-center mb-4 sm:mb-6 text-sm sm:text-base'>{note}</div>}
    {/* Subscribe/Buy Button */}
    <button
      className='w-full bg-[#A33333] text-white plabs-title-medium-16 sm:plabs-title-medium-20 rounded-full py-3 sm:py-4 mb-4 hover:bg-[#8b2323] transition-colors'
      onClick={onSubscribe}
    >
      {buttonLabel}
    </button>
    {/* Contact us link */}
    <div className='text-center w-full text-sm sm:text-base'>
      <a href={`mailto:${contactEmail}`} className='text-[#667085] underline font-medium hover:text-brand'>
        Contact us
      </a>
      <span className='text-[#667085]'> if you have any questions</span>
    </div>
  </div>
)

export default ProductFeeCard
