import Badge from '@/components/ui/badge'

interface ProductHeroProps {
  tags: string[]
  name: string
  description: string
}

export const ProductHero = ({ tags, name, description }: ProductHeroProps) => {
  return (
    <div className='bg-[url(/f13f62c4fd396190072e47ba7a36966ad80f3c74.png)] bg-cover bg-center bg-no-repeat rounded-xl p-8 relative overflow-hidden'>
      <div className='absolute inset-0 bg-pattern opacity-10'></div>
      <div className='absolute inset-0 bg-gradient-to-r from-white/80 via-white/40 to-transparent'></div>
      <div className='relative z-10'>
        <div className='flex gap-2 mb-4'>
          {tags.map((tag, index) => (
            <Badge key={index} variant='neutral' className='bg-white/20 text-white'>
              {tag}
            </Badge>
          ))}
        </div>
        <h1 className='plabs-headline-bold-36 text-greyscale-9 mb-2'>{name}</h1>
        <p className='plabs-body-regular-16 text-greyscale-8 max-w-2xl'>{description}</p>
      </div>
    </div>
  )
}
