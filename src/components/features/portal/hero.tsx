import { Icons } from '@/components/ui/icons'

interface PortalHeroProps {
  title: string
  subtitle: string
  description: string
  accountType: string
  backgroundImage?: string
}

const PortalHero = ({
  title,
  subtitle,
  description,
  accountType,
  backgroundImage = '/f13f62c4fd396190072e47ba7a36966ad80f3c74.png',
}: PortalHeroProps) => {
  return (
    <section>
      <div>
        <div
          className='relative bg-cover bg-center bg-no-repeat rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-12 xl:p-16 overflow-hidden min-h-[200px] sm:min-h-[250px] lg:min-h-[300px]'
          style={{ backgroundImage: `url(${backgroundImage})` }}
        >
          {/* Overlay gradient pink */}
          <div
            className='absolute inset-0 rounded-2xl sm:rounded-3xl'
            style={{ background: 'linear-gradient(90deg, #F7D7D7 0%, #F7D7D7CC 60%, #FFFFFF00 100%)' }}
          ></div>

          <div className='relative z-10'>
            {/* Title */}
            <h1 className='plabs-display-regular-36 sm:plabs-display-regular-42 lg:plabs-display-regular-54 text-greyscale-9 mb-2 sm:mb-4'>
              {title}
            </h1>

            {/* Subtitle with account type badge */}
            <div className='flex items-center gap-3 mb-4'>
              <p className='plabs-body-regular-16 sm:plabs-body-regular-18 lg:plabs-body-regular-20 text-greyscale-8'>
                {subtitle}
              </p>
              <span className='bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium'>
                {accountType}
              </span>
            </div>

            {/* Description */}
            <p className='plabs-body-regular-16 sm:plabs-body-regular-18 lg:plabs-body-regular-20 text-greyscale-8 leading-relaxed max-w-2xl'>
              {description}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PortalHero
