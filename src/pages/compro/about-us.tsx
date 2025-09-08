import Layout from '@/components/compro/layout'
import ComproHero from '@/components/compro/shared/ComproHero'
import Image from 'next/image'
import Link from 'next/link'

export default function AboutUsPage() {
  return (
    <Layout>
      {/* Hero Section */}
      <ComproHero title='About IDX Data' subtitle='' />

      {/* IDX Data Service Section */}
      <section className='py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8'>
        <div className='max-w-7xl mx-auto flex flex-col gap-8 sm:gap-12 lg:gap-16'>
          <div className='flex flex-col gap-4 w-full lg:w-[80%]'>
            <h2 className='plabs-display-bold-54 text-brand'>IDX Data Service</h2>
            <p className='plabs-headline-medium-24 text-greyscale-8 indent-4 sm:indent-8 lg:indent-12'>
              The capital market industry has evolved into one of the most data-driven sectors in today's economy.
              Investors, analysts, institutions, and other stakeholders increasingly depend on reliable, comprehensive,
              and timely data to inform investment decisions and develop effective market strategies.
            </p>
          </div>
          <div className='flex flex-col lg:flex-row gap-8 sm:gap-12 lg:gap-16'>
            <div className='w-full lg:w-1/2'>
              <Image
                src='/compro/feaa04a04924cfd0027e2ff968e946f7ba1d3202.png'
                alt='IDX Data Service'
                width={500}
                height={500}
                className='w-full h-64 sm:h-80 lg:h-96 object-cover rounded-lg'
              />
            </div>
            <div className='flex flex-col gap-4 w-full lg:w-1/2'>
              <p className='plabs-body-regular-20 text-greyscale-6'>
                IDX Data Services is committed to meeting these critical information needs by delivering high-quality
                market data directly from the source—Indonesia Stock Exchange (IDX). Through system-to-system data
                transmission, we provide efficient, secure, and seamless distribution of data, enabling faster access
                and integration.
                <br />
                <br />
                Whether you require real-time, delayed, end-of-day, or historical log data, IDX Data Services ensures
                the availability of accurate and exclusive market information to support decision-making across the
                capital and financial markets.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* IDX License Products Section */}
      <section className='py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8'>
        <div className='max-w-7xl mx-auto flex flex-col gap-8 sm:gap-12 lg:gap-16'>
          <div className='flex flex-col gap-4 w-full lg:w-[80%]'>
            <h2 className='plabs-display-bold-54 text-brand'>IDX License Products</h2>
          </div>
          <div className='flex flex-col lg:flex-row gap-8 sm:gap-12 lg:gap-16'>
            <div className='w-full'>
              <Image
                src='/compro/e8b9a637497940fe153441ac5092572f3f0b9b2b.png'
                alt='IDX License Products'
                width={1296}
                height={545}
                className='w-full h-full object-contain rounded-lg'
              />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}
