import { useEffect, useState } from 'react'
import Pdf from '@/components/features/pdf/pdf'
import { Button } from '@/components/ui/button/button'
import { cn } from '@/lib/utils'

const PDF_DATA = [
  {
    id: 'product-market-data',
    title: 'Product Market Data PDF',
  },
  {
    id: 'update-non-product',
    title: 'Update Non Product PDF',
  },
  {
    id: 'terminate',
    title: 'Terminate PDF',
  },
  {
    id: 'one-time-purchase',
    title: 'One Time Purchase - Historical PDF',
  },
  {
    id: 'approval-record',
    title: 'Approval Record PDF',
  },
  {
    id: 'quotation',
    title: 'Quotation PDF',
  },
]

const Page = () => {
  const [isClient, setIsClient] = useState(false)
  const [selectedPdf, setSelectedPdf] = useState<string>('product-market-data')
  useEffect(() => setIsClient(true), [])

  const handlePdf = (id: string) => {
    setSelectedPdf(id)
  }

  if (!isClient) return null
  return (
    <div className='flex flex-col' style={{ height: '100vh' }}>
      <div className='flex items-center gap-4 p-4'>
        {PDF_DATA.map((pdf) => (
          <Button
            key={pdf.id}
            onClick={() => handlePdf(pdf.id)}
            className={cn('btn-outline-greyscale', selectedPdf === pdf.id && 'btn-brand !border-brand !text-white')}
          >
            {pdf.title}
          </Button>
        ))}
      </div>
      <Pdf id={selectedPdf} />
    </div>
  )
}

export default Page
