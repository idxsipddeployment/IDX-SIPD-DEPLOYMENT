import { useState } from 'react'
import Layout from '@/components/compro/layout'
import ComproHero from '@/components/compro/shared/ComproHero'
import ComproAccordion from '@/components/compro/shared/ComproAccordion'
import ProductCard from '@/components/features/portal/product/shared/ProductCard'
import Link from 'next/link'

export default function ProductPage() {
  const products = [
    {
      id: 1,
      name: 'IDX ITCH Total View',
      description:
        'Real-time price data direct from the trading engine with the lowest latency in delivery of market data.',
      tags: ['IDX Market Data'],
      detailLink: '/compro/product/market-data',
    },
    {
      id: 2,
      name: 'IDX Equity & Derivative Log Data',
      description:
        'Real-time price data direct from the trading engine with the lowest latency in delivery of market data.',
      tags: ['IDX Market Data Historical'],
      detailLink: '/compro/product/market-data',
    },
    {
      id: 3,
      name: 'IDX Non-Display',
      description:
        'Real-time price data direct from the trading engine with the lowest latency in delivery of market data.',
      tags: ['IDX Market Data'],
      detailLink: '/compro/product/market-data',
    },
    {
      id: 4,
      name: 'IDX Index License',
      description: "Utilize IDX's official indices for product creation, benchmarking, or research purposes.",
      tags: ['IDX Index License'],
      detailLink: '/compro/product/index-licensee',
    },
    {
      id: 5,
      name: 'IDX Historical Data',
      description: "Gain insights into market movements over time with IDX's comprehensive Historical Data.",
      tags: ['IDX Historical Data'],
      detailLink: '/compro/product',
    },
    {
      id: 6,
      name: 'IDX Real-Time Data',
      description: 'Access live market information with minimal delay for critical trading decisions.',
      tags: ['IDX Market Data'],
      detailLink: '/compro/product/market-data',
    },
  ]

  const faqs = [
    {
      question: 'What types of Market Data does IDX provide?',
      answer:
        'IDX offers Market Data in Real-Time, Delayed, End of Day, and Historical formats to meet various analytical and operational needs.',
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

  const handleReadMoreClick = () => {
    // Handle read more functionality
    console.log('Read more FAQs clicked')
  }

  return (
    <Layout>
      {/* Hero Section */}
      <ComproHero title='Our Products' />

      {/* Check Our Product Section */}
      <section className='pt-12 sm:pt-16 lg:pt-20 bg-white px-4 sm:px-6 lg:px-8'>
        <div className='max-w-4xl mx-auto text-center'>
          <h2 className='plabs-headline-semibold-36 text-gray-800 mb-6'>Check Our Product</h2>
          <textarea
            className='text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed mb-8 w-full rounded-lg border border-gray-300 p-4 resize-none focus:outline-none focus:ring-2 focus:ring-brand'
            rows={4}
            readOnly
            value='Our goal is to provide comprehensive capital market data solutions through advanced technology and seamless integration, empowering financial institutions with accurate market data and regulatory-compliant delivery.'
          />
          <Link href='/compro/product/market-data'>
            <button className='bg-brand text-white px-8 py-3 rounded-full hover:bg-brand/80 transition-colors font-medium'>
              Search Product
            </button>
          </Link>
        </div>
      </section>

      {/* Product Cards Section */}
      <section className='py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8'>
        <div className='max-w-7xl mx-auto'>
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8'>
            {products.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                name={product.name}
                description={product.description}
                tags={product.tags}
                detailLink={product.detailLink}
              />
            ))}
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
