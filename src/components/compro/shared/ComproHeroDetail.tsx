import React from 'react'

interface BreadcrumbItem {
  label: string
  href?: string
  icon?: React.ReactNode
}

interface ComproHeroProps {
  title: string
  subtitle?: string
  backgroundImage?: string
  breadcrumbs?: BreadcrumbItem[]
  tags?: string[]
}

const ComproHeroDetail = ({
  title,
  subtitle = 'Our new products for a new and better experience',
  backgroundImage = '/compro/feaa04a04924cfd0027e2ff968e946f7ba1d3202.png',
  breadcrumbs = [],
  tags = [],
}: ComproHeroProps) => {
  return (
    <section className='py-6 sm:py-8 lg:py-12 px-4 sm:px-6 lg:px-8'>
      <div className='max-w-7xl mx-auto'>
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
            {/* Breadcrumbs */}
            {breadcrumbs.length > 0 && (
              <nav className='mb-4 sm:mb-6 lg:mb-8'>
                <ol className='flex items-center space-x-1 sm:space-x-2 bg-white/60 border border-greyscale-1 rounded-lg sm:rounded-xl px-3 sm:px-6 py-2 sm:py-3 plabs-title-medium-12 sm:plabs-title-medium-14 text-greyscale-8 backdrop-blur-sm flex-wrap'>
                  {breadcrumbs.map((item, idx) => (
                    <li key={idx} className='flex items-center'>
                      {item.icon && <span className='mr-1'>{item.icon}</span>}
                      {item.href && idx !== breadcrumbs.length - 1 ? (
                        <a href={item.href} className='hover:text-greyscale-5 transition-colors'>
                          {item.label}
                        </a>
                      ) : (
                        <span className={idx === breadcrumbs.length - 1 ? 'text-greyscale-5' : ''}>{item.label}</span>
                      )}
                      {idx < breadcrumbs.length - 1 && <span className='mx-1 sm:mx-2'>/</span>}
                    </li>
                  ))}
                </ol>
              </nav>
            )}
            {/* Tags */}
            {tags.length > 0 && (
              <div className='flex flex-wrap gap-2 sm:gap-4 lg:gap-6 mb-4 sm:mb-6 lg:mb-8'>
                {tags.map((tag, i) => (
                  <span
                    key={i}
                    className='inline-block border-2 border-brand text-brand bg-white/60 px-4 sm:px-6 lg:px-8 py-2 sm:py-3 rounded-full plabs-title-medium-12 sm:plabs-title-medium-14 lg:plabs-title-medium-16'
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
            {/* Title & Subtitle */}
            <h1 className='plabs-display-regular-36 sm:plabs-display-regular-42 lg:plabs-display-regular-54 text-greyscale-9 mb-2 sm:mb-4'>
              {title}
            </h1>
            <p className='plabs-body-regular-16 sm:plabs-body-regular-18 lg:plabs-body-regular-20 text-greyscale-8'>
              {subtitle}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ComproHeroDetail
