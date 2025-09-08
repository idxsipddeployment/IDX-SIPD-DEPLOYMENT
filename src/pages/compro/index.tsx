import { useState } from 'react'
import Layout from '@/components/compro/layout'
import ComproAccordion from '@/components/compro/shared/ComproAccordion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import Link from 'next/link'
import Image from 'next/image'

export default function ComproPage() {
  const heroSlides = [
    {
      title: 'IDX ITCH Total View',
      subtitle: 'Our new products for a new and better experience',
      buttonText: 'Check Product',
      link: '/compro/product/market-data',
    },
    {
      title: 'Real-Time Market Data',
      subtitle: 'Get instant access to live market information',
      buttonText: 'Learn More',
      link: '/compro/product',
    },
    {
      title: 'Comprehensive Solutions',
      subtitle: 'Complete trading and investment data solutions',
      buttonText: 'Explore Now',
      link: '/compro/about-us',
    },
    {
      title: 'Professional Tools',
      subtitle: 'Advanced analytics and reporting capabilities',
      buttonText: 'Get Started',
      link: '/compro/inquiry',
    },
  ]

  const faqs = [
    {
      question: 'What types of Market Data does IDX provide?',
      answer:
        'IDX provides comprehensive Market Data including Real-Time, Delayed, End of Day, and Historical data formats to meet various trading and analysis needs.',
    },
    {
      question: 'Who can subscribe to IDX data products?',
      answer:
        'Financial institutions, brokers, traders, and authorized market participants can subscribe to IDX data products after meeting our eligibility requirements.',
    },
    {
      question: 'What is the purpose of an IDX Index License?',
      answer:
        "An IDX Index License allows you to utilize IDX's official indices for product creation, benchmarking, or research purposes.",
    },
    {
      question: 'How can I access Historical Data from IDX?',
      answer:
        'Historical Data can be accessed through our data portal after subscribing to the appropriate data package and obtaining necessary permissions.',
    },
    {
      question: 'Is there a difference between Real-Time and Delayed Market Data?',
      answer:
        'Yes, Real-Time data provides immediate market updates, while Delayed data has a specified delay period, typically 15-20 minutes.',
    },
  ]

  const products = [
    {
      title: 'Market Data',
      description:
        'Comprehensive access to real-time, delayed, and end-of-day market data for informed trading decisions.',
      image: '/compro/16842a451202ceb468b7468c70475ae7bf96d630.jpg',
      buttonText: 'Check Product',
      link: '/compro/product/market-data',
    },
    {
      title: 'Index License',
      description: "Utilize IDX's official indices for product creation, benchmarking, or research purposes.",
      image: '/compro/c77f7cc956ea19d83b85f3e652a2eb773252873d.jpg',
      buttonText: 'Check Product',
      link: '/compro/product/index-licensee',
    },
    {
      title: 'Historical Data',
      description: "Gain insights into market movements over time with IDX's Historical Data.",
      image: '/compro/13f205e9ab12caf5492fcb906d2b73c8162353ca.jpg',
      buttonText: 'Check Product',
      link: '/compro/product',
    },
  ]

  const handleReadMoreClick = () => {
    // Handle read more functionality
    console.log('Read more FAQs clicked')
  }

  return (
    <Layout>
      {/* Hero Section with Swiper */}
      <section className='py-6 sm:py-8 lg:py-12 px-4 sm:px-6 lg:px-8'>
        <div className='max-w-7xl mx-auto'>
          <Swiper
            modules={[Pagination, Autoplay]}
            pagination={{
              clickable: true,
              renderBullet: function (index, className) {
                return `<span class="${className} w-2 h-2 sm:w-3 sm:h-3 bg-white opacity-50 rounded-full mx-1"></span>`
              },
            }}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            loop={true}
            className='h-[300px] sm:h-[400px] lg:h-[500px] rounded-xl overflow-hidden'
          >
            {heroSlides.map((slide, index) => (
              <SwiperSlide key={index}>
                <div className='flex items-center justify-center h-full relative bg-[url(/f13f62c4fd396190072e47ba7a36966ad80f3c74.png)] bg-cover bg-center bg-no-repeat text-white'>
                  <div className='absolute inset-0 bg-gradient-to-r from-red-800/80 via-red-600/60 to-transparent'></div>
                  <div className='w-full h-full flex items-center relative z-10'>
                    <div className='max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 w-full'>
                      <div className='grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 items-center h-full'>
                        <div className='text-center lg:text-left'>
                          <h1 className='plabs-display-regular-36 sm:plabs-display-regular-42 lg:plabs-display-regular-54'>
                            {slide.title}
                          </h1>
                          <p className='plabs-body-regular-16 sm:plabs-body-regular-18 lg:plabs-body-regular-20 mt-2 opacity-80'>
                            {slide.subtitle}
                          </p>
                          <Link href={slide.link}>
                            <button className='bg-transparent border-2 border-white text-white px-3 sm:px-4 lg:px-6 xl:px-8 py-2 sm:py-3 rounded-full hover:bg-white hover:text-red-600 transition-colors mt-3 sm:mt-4 lg:mt-6 text-xs sm:text-sm lg:text-base'>
                              {slide.buttonText}
                            </button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* Our Product Section */}
      <section className='py-12 sm:py-16 lg:py-20 bg-white px-4 sm:px-6 lg:px-8'>
        <div className='max-w-7xl mx-auto'>
          <div className='text-center mb-6 sm:mb-8 lg:mb-12'>
            <h2 className='plabs-headline-medium-28 sm:plabs-headline-medium-32 lg:plabs-headline-medium-36 text-gray-800 mb-2 sm:mb-4'>
              Our Product
            </h2>
          </div>

          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8'>
            {products.map((product, index) => (
              <div
                key={index}
                className='bg-gray-50 rounded-lg sm:rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300'
              >
                {/* Content Section */}
                <div className='p-4 sm:p-6'>
                  <Image
                    src={product.image}
                    alt={product.title}
                    width={240}
                    height={240}
                    className='mb-4 sm:mb-6 w-full h-48 sm:h-56 lg:h-64 object-cover rounded-lg'
                  />
                  <h3 className='plabs-headline-medium-20 sm:plabs-headline-medium-24 text-gray-800 mb-2 sm:mb-3'>
                    {product.title}
                  </h3>
                  <p className='plabs-body-regular-14 sm:plabs-body-regular-16 mb-4 sm:mb-6 leading-relaxed'>
                    {product.description}
                  </p>
                  <Link href={product.link}>
                    <button className='bg-white border text-gray-800 px-3 sm:px-4 py-2 sm:py-3 rounded-full hover:bg-gray-800 hover:text-white transition-colors font-medium text-sm sm:text-base'>
                      {product.buttonText}
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trading Holiday Section */}
      <section className='py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-greyscale-1'>
        <div className='max-w-7xl mx-auto'>
          <h2 className='plabs-headline-medium-28 sm:plabs-headline-medium-32 lg:plabs-headline-medium-36 text-center mb-6 sm:mb-8'>
            Trading Holiday
          </h2>

          {/* Alert Box */}
          <div className='flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 bg-[#F4F6FA] border border-[#E0E4EA] rounded-lg sm:rounded-xl px-4 sm:px-6 py-4 sm:py-5 mb-6 sm:mb-8'>
            <svg
              className='w-6 h-6 sm:w-7 sm:h-7 text-[#1D2939] flex-shrink-0'
              fill='none'
              viewBox='0 0 24 24'
              stroke='currentColor'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M12 9v2m0 4h.01M21 12A9 9 0 1 1 3 12a9 9 0 0 1 18 0zm-9-4h.01'
              />
            </svg>
            <div>
              <div className='font-semibold text-base sm:text-lg text-[#1D2939] mb-1'>
                Commercial Hindu Saka New Year 1947
              </div>
              <div className='text-[#667085] text-sm sm:text-base'>
                We’re gonna have a trading holiday on 28 March 2025, please contact your PIC for document that need to
                be done on that day
              </div>
            </div>
          </div>

          {/* Table */}
          <div className='overflow-x-auto rounded-lg sm:rounded-xl'>
            <table className='min-w-full text-left'>
              <thead>
                <tr className='bg-[#A33333] text-white'>
                  <th className='px-3 sm:px-6 py-3 sm:py-4 font-medium text-sm sm:text-base'>Month</th>
                  <th className='px-3 sm:px-6 py-3 sm:py-4 font-medium text-sm sm:text-base'>Day</th>
                  <th className='px-3 sm:px-6 py-3 sm:py-4 font-medium text-sm sm:text-base'>Date</th>
                  <th className='px-3 sm:px-6 py-3 sm:py-4 font-medium text-sm sm:text-base'>Remarks</th>
                  <th className='px-3 sm:px-6 py-3 sm:py-4 font-medium text-sm sm:text-base'>Trading Day</th>
                </tr>
              </thead>
              <tbody className='text-[#1D2939] text-sm sm:text-base'>
                <tr className='bg-white'>
                  <td className='px-3 sm:px-6 py-3 sm:py-4 align-top' rowSpan={2}>
                    March
                  </td>
                  <td className='px-3 sm:px-6 py-3 sm:py-4'>Friday</td>
                  <td className='px-3 sm:px-6 py-3 sm:py-4'>28</td>
                  <td className='px-3 sm:px-6 py-3 sm:py-4'>Commercial Hindu Saka New Year 1947</td>
                  <td className='px-3 sm:px-6 py-3 sm:py-4' rowSpan={2}>
                    19
                  </td>
                </tr>
                <tr className='bg-[#F4F6FA]'>
                  {/* Month cell is merged above */}
                  <td className='px-3 sm:px-6 py-3 sm:py-4'>Monday</td>
                  <td className='px-3 sm:px-6 py-3 sm:py-4'>31</td>
                  <td className='px-3 sm:px-6 py-3 sm:py-4'>Eid al-Fitr 1446 Hijriah</td>
                  {/* Trading Day cell is merged above */}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* About IDX Data Section (from Figma) */}
      <section className='py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-greyscale-1'>
        <div className='max-w-7xl mx-auto'>
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center'>
            <div className='relative order-2 lg:order-1'>
              <div className='w-full h-48 sm:h-64 lg:h-80 xl:h-96 rounded-lg overflow-hidden flex items-center justify-center bg-gray-200'>
                <Image
                  src='/compro/feaa04a04924cfd0027e2ff968e946f7ba1d3202.png'
                  alt='IDX Building'
                  width={600}
                  height={400}
                  className='w-full h-full object-cover'
                />
              </div>
            </div>
            <div className='space-y-3 sm:space-y-4 lg:space-y-6 order-1 lg:order-2'>
              <h2 className='plabs-title-regular-16 sm:plabs-title-regular-18 lg:plabs-title-regular-20 text-greyscale-6'>
                About IDX Data
              </h2>
              <p className='plabs-body-regular-12 sm:plabs-body-regular-14 lg:plabs-body-regular-16 text-greyscale-9'>
                The Indonesia Stock Exchange (IDX) provides a variety of Market Data products to facilitate informed
                decision-making in the capital market. These include IDX Market Data, Connection License, Index License,
                Publications, and Advertisements—available in Real-Time, Delayed, End of Day, and Historical formats for
                diverse institutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <ComproAccordion
        faqs={faqs}
        title='Frequently Asked Questions'
        showReadMoreButton={true}
        readMoreButtonText='Read more FAQs'
        onReadMoreClick={handleReadMoreClick}
        className='!bg-greyscale-1'
      />
    </Layout>
  )
}
