import Layout from '@/components/compro/layout'
import Image from 'next/image'
import ComproAccordion from '@/components/compro/shared/ComproAccordion'
import ComproHeroDetail from '@/components/compro/shared/ComproHeroDetail'
import { Icons } from '@/components/ui/icons'
import { useState } from 'react'
import SectionTitleCard from '@/components/compro/shared/SectionTitleCard'
import DataProvidedGrid from '@/components/compro/shared/DataProvidedGrid'
import ProductFeeCard from '@/components/compro/shared/ProductFeeCard'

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

export default function MarketDataDetailPage() {
  const [activeTab, setActiveTab] = useState(0)
  const tabList = [{ label: 'Product Fee' }, { label: 'How to subscribe' }]

  return (
    <Layout>
      {/* Hero Section */}
      <ComproHeroDetail
        title='Sri Kehati'
        subtitle='An index that measures the stock price performance of 25 listed companies, selected by KEHATI Foundation, that have good performance in encouraging sustainable businesses, as well as having an awareness of the environment, social, and good corporate governance or called Sustainable and Responsible Investment (SRI). SRI-KEHATI is a jointly developed index with the Indonesian Biodiversity Foundation (KEHATI Foundation).'
        backgroundImage='/f13f62c4fd396190072e47ba7a36966ad80f3c74.png'
        breadcrumbs={[
          { label: 'Product', href: '/compro/product', icon: <Icons.ArrowRight className='w-4 h-4' /> },
          { label: 'IDX Index License', href: '/compro/product/index-licensee' },
          { label: 'Sri Kehati' },
        ]}
        tags={['IDX Index License', 'Partnership']}
      />

      {/* Tab Content */}
      <div className='max-w-7xl mx-auto flex flex-col lg:flex-row gap-4 lg:gap-8 px-4 sm:px-6 lg:px-8'>
        {/* Tab List */}
        <div className='lg:min-w-[220px] pt-4'>
          <div className='flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-x-visible'>
            {tabList.map((tab, idx) => (
              <button
                key={tab.label}
                onClick={() => setActiveTab(idx)}
                className={`text-left px-3 sm:px-4 py-2 rounded-none border-b-2 lg:border-b-0 lg:border-l-4 transition-all whitespace-nowrap lg:whitespace-normal
                  ${
                    activeTab === idx
                      ? 'border-[#A33333] font-bold text-greyscale-9 bg-white'
                      : 'border-transparent font-normal text-greyscale-7 bg-transparent hover:bg-greyscale-2'
                  }
                `}
                style={{ outline: 'none' }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
        {/* Tab Panel */}
        <div className='flex-1'>
          {activeTab === 0 && (
            <section className='pb-8 sm:pb-12 lg:pb-16 px-0 sm:px-0 lg:px-0 bg-white'>
              <div className='flex flex-col'>
                <SectionTitleCard title='Product Fee' />
                <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
                  <ProductFeeCard
                    title='Local Company'
                    tables={[
                      {
                        rows: [{ label: 'Active Fund', value: '44.000.000' }],
                      },
                      {
                        title: 'Asset Under Management Fee',
                        rows: [
                          { label: 'Average Asset Under Management (AUM) / Quarter', value: 'Licensee fee / Quarter' },
                          {
                            label: '<Rp100 Miliar',
                            value: '1.5 bps x (Average AUM Value)',
                          },
                          { label: 'Rp100 Miliar - Rp250 Miliar', value: '1 bps x (Average AUM Value)' },
                          { label: '>Rp250 Miliar', value: '0.5 bps x (Average AUM Value)' },
                        ],
                      },
                    ]}
                    distributionMethod='Direct & Indirect'
                    note='Minimum Rp12,500,000 and maximum Rp100,000,000'
                  />
                  <ProductFeeCard
                    title='Foreign Company'
                    tables={[
                      {
                        rows: [{ label: 'Active Fund', value: '44.000.000' }],
                      },
                      {
                        title: 'Asset Under Management Fee',
                        rows: [
                          { label: 'Average Asset Under Management (AUM) / Quarter', value: 'Licensee fee / Quarter' },
                          { label: '<USD10 Million', value: '1.5 bps x (Average AUM Value)' },
                          { label: 'USD10 Million - USD25 Million', value: '1 bps x (Average AUM Value)' },
                          { label: '>USD25 Million', value: '0.5 bps x (Average AUM Value)' },
                        ],
                      },
                    ]}
                    distributionMethod='Direct & Indirect'
                    note='Minimum 1.250 USD'
                  />
                </div>
              </div>
            </section>
          )}
          {activeTab === 1 && (
            <section className='pb-8 sm:pb-12 lg:pb-16 px-0 sm:px-0 lg:px-0'>
              <div className=''>
                <div
                  className='px-6 py-4 rounded-lg mb-4'
                  style={{ background: 'linear-gradient(90deg, #A33333 0%, #521A1A 100%)' }}
                >
                  <div className='plabs-title-medium-20 text-white'>How to Subscribe</div>
                </div>
                <div>
                  <Image
                    src='/compro/ad30606dc759b2972d7a18d987ea8fd5b8c66f9c.png'
                    alt='How to Subscribe'
                    width={1028}
                    height={400}
                    className='w-full h-auto object-cover'
                  />
                </div>
              </div>
            </section>
          )}
        </div>
      </div>

      {/* FAQ Section */}
      <ComproAccordion
        faqs={faqs}
        title='Frequently Asked Questions'
        showReadMoreButton={true}
        readMoreButtonText='Read more FAQs'
      />
    </Layout>
  )
}
