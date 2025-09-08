import Link from 'next/link'
import { Icons } from '@/components/ui/icons'
import Badge from '@/components/ui/badge'
import CardBorder from '@/components/ui/card/cardBorder'

interface ProductCardProps {
  id: number
  name: string
  description: string
  tags: string[]
  detailLink: string
}

const ProductCard = ({ id, name, description, tags, detailLink }: ProductCardProps) => {
  return (
    <CardBorder className='flex flex-col gap-2 bg-greyscale-1 hover:shadow-lg transition-shadow'>
      {/* Header with background gradient */}
      <div className='bg-[url(/f13f62c4fd396190072e47ba7a36966ad80f3c74.png)] bg-cover bg-center bg-no-repeat rounded-lg rounded-b-none p-4 relative overflow-hidden -m-6 mb-0'>
        <div className='flex gap-2'>
          {tags.map((tag, index) => (
            <Badge key={index} className='bg-white/20 text-white text-xs'>
              {tag}
            </Badge>
          ))}
        </div>
      </div>

      <h3 className='plabs-title-semibold-16 text-greyscale-9 mt-4'>{name}</h3>

      {/* Description */}
      <div className='flex-1'>
        <p className='plabs-body-regular-14 text-greyscale-8 leading-relaxed'>{description}</p>
      </div>

      {/* Footer with action */}
      <div className='flex mt-4'>
        <Link
          href={detailLink}
          className='plabs-title-medium-12 text-brand hover:text-brand-8 flex items-center gap-1 transition-colors'
        >
          See Details
          <Icons.ChevronRight className='w-4 h-4' />
        </Link>
      </div>
    </CardBorder>
  )
}

export default ProductCard
