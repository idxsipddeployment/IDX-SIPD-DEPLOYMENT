interface ComproHeroProps {
  title: string
  subtitle?: string
  backgroundImage?: string
}

const ComproHero = ({
  title,
  subtitle = 'Our new products for a new and better experience',
  backgroundImage = '/compro/feaa04a04924cfd0027e2ff968e946f7ba1d3202.png',
}: ComproHeroProps) => {
  return (
    <section className='py-8 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8'>
      <div className='max-w-7xl mx-auto'>
        <div
          className='relative flex flex-col justify-center bg-cover bg-center bg-no-repeat rounded-xl p-6 sm:p-8 lg:p-12 xl:p-16 overflow-hidden min-h-[200px] sm:min-h-[250px] lg:min-h-[300px]'
          style={{ backgroundImage: `url(${backgroundImage})` }}
        >
          <div className='absolute inset-0 bg-gradient-to-r from-[#00000076] to-[#00000000]'></div>
          <div className='relative z-10'>
            <h1 className='plabs-display-regular-36 sm:plabs-display-regular-42 lg:plabs-display-regular-54 text-white mb-2 sm:mb-4'>
              {title}
            </h1>
            <p className='plabs-body-regular-16 sm:plabs-body-regular-18 lg:plabs-body-regular-20 text-white max-w-2xl'>
              {subtitle}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ComproHero
