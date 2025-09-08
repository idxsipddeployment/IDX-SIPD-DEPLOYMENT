import Layout from '@/components/compro/layout'
import Image from 'next/image'
import ComproAccordion from '@/components/compro/shared/ComproAccordion'
import ComproHeroDetail from '@/components/compro/shared/ComproHeroDetail'
import { Icons } from '@/components/ui/icons'
import { useState } from 'react'
import SectionTitleCard from '@/components/compro/shared/SectionTitleCard'
import DataProvidedGrid from '@/components/compro/shared/DataProvidedGrid'
import ProductFeeCard from '@/components/compro/shared/ProductFeeCard'

const DATA_PROVIDED = [
  'Trading Status',
  'Stock Data',
  'Broker Data',
  'Derivative Contact Data',
  'Index Data',
  'Equity Order',
  'Derivative Order',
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

export default function MarketDataNonDisplayDetailPage() {
  const [activeTab, setActiveTab] = useState(0)
  const tabList = [{ label: 'Data Provided' }, { label: 'Product Fee' }, { label: 'How to subscribe' }]

  return (
    <Layout>
      {/* Hero Section */}
      <ComproHeroDetail
        title='IDX Non-Display'
        subtitle='Real-time price data direct from the trading engine with the lowest latency in delivery of market data.'
        backgroundImage='/f13f62c4fd396190072e47ba7a36966ad80f3c74.png'
        breadcrumbs={[
          { label: 'Product', href: '/compro/product', icon: <Icons.ArrowRight className='w-4 h-4' /> },
          { label: 'IDX Market Data', href: '/compro/product/market-data' },
          { label: 'IDX Non-Display' },
        ]}
        tags={['IDX Market Data', 'Non-Display']}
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
            <section className='pb-8 sm:pb-12 lg:pb-16 px-0 sm:px-0 lg:px-0'>
              <div className='flex flex-col justify-center items-center'>
                <SectionTitleCard title='Data Provided' />
                <DataProvidedGrid items={DATA_PROVIDED} />
                <button className='bg-[#A33333] text-white plabs-title-medium-20 rounded-full p-4 hover:bg-[#8b2323] transition-colors mt-4'>
                  Download Product Sample Data
                </button>
              </div>
            </section>
          )}
          {activeTab === 1 && (
            <section className='pb-8 sm:pb-12 lg:pb-16 px-0 sm:px-0 lg:px-0 bg-white'>
              <div className='flex flex-col'>
                <SectionTitleCard title='Product Fee' />

                {/* Category 1 */}
                <div className='mb-8'>
                  <h3 className='text-2xl font-medium text-greyscale-10 mb-4'>Category 1</h3>
                  <p className='text-greyscale-8 mb-6'>
                    Usage purpose : Algorithmic Trading; Semi-automated Trading; Hedging Applications; Market-making
                    Applications; Program Trading; Smart Order Routing; Basket Trading Application; and Other activities
                    related to trading.
                  </p>
                  <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
                    <ProductFeeCard
                      title='Local Company'
                      tables={[
                        {
                          title: 'Group Company',
                          rows: [
                            { label: 'Main Connection Fee', value: 'IDR 22.000.000' },
                            { label: 'Additional Connection Fee', value: 'IDR 11.000.000' },
                          ],
                        },
                        {
                          title: 'Non Group Company',
                          rows: [
                            { label: 'Main Connection Fee', value: 'IDR 11.000.000' },
                            { label: 'Additional Connection Fee', value: 'IDR 5.500.000' },
                          ],
                        },
                      ]}
                      distributionMethod='Direct & Indirect'
                    />
                    <ProductFeeCard
                      title='Foreign Company'
                      tables={[
                        {
                          title: 'Group Company',
                          rows: [
                            { label: 'Main Connection Fee', value: 'USD 3.900' },
                            { label: 'Additional Connection Fee', value: 'USD 1.950' },
                          ],
                        },
                        {
                          title: 'Non Group Company',
                          rows: [
                            { label: 'Main Connection Fee', value: 'USD 1.950' },
                            { label: 'Additional Connection Fee', value: 'USD 1.000' },
                          ],
                        },
                      ]}
                      distributionMethod='Direct & Indirect'
                    />
                  </div>
                </div>

                {/* Category 2 */}
                <div className='mb-8'>
                  <h3 className='text-2xl font-medium text-greyscale-10 mb-4'>Category 2</h3>
                  <p className='text-greyscale-8 mb-6'>
                    Usage purpose : Fund Administration; Portfolio Valuation; Quantitative Analysis; Risk Management;
                    Surveillance; and Other supporting activities related to the capital market.
                  </p>
                  <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
                    <ProductFeeCard
                      title='Local Company'
                      tables={[
                        {
                          title: 'Group Company',
                          rows: [
                            { label: 'Main Connection Fee', value: 'IDR 22.000.000' },
                            { label: 'Additional Connection Fee', value: 'IDR 11.000.000' },
                          ],
                        },
                        {
                          title: 'Non Group Company',
                          rows: [
                            { label: 'Main Connection Fee', value: 'IDR 11.000.000' },
                            { label: 'Additional Connection Fee', value: 'IDR 5.500.000' },
                          ],
                        },
                      ]}
                      distributionMethod='Direct & Indirect'
                    />
                    <ProductFeeCard
                      title='Foreign Company'
                      tables={[
                        {
                          title: 'Group Company',
                          rows: [
                            { label: 'Main Connection Fee', value: 'USD 3.900' },
                            { label: 'Additional Connection Fee', value: 'USD 1.950' },
                          ],
                        },
                        {
                          title: 'Non Group Company',
                          rows: [
                            { label: 'Main Connection Fee', value: 'USD 1.950' },
                            { label: 'Additional Connection Fee', value: 'USD 1.000' },
                          ],
                        },
                      ]}
                      distributionMethod='Direct & Indirect'
                    />
                  </div>
                </div>

                {/* Category 3 */}
                <div className='mb-8'>
                  <h3 className='text-2xl font-medium text-greyscale-10 mb-4'>Category 3</h3>
                  <p className='text-greyscale-8 mb-6'>Usage purpose : Index Creation</p>
                  <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
                    <ProductFeeCard
                      title='Local Company'
                      tables={[
                        {
                          title: 'Tier 1 : Index Creation (Number of Index 1-10)',
                          rows: [
                            { label: 'Main Connection Fee', value: 'IDR 34.500.000' },
                            { label: 'Additional Connection Fee', value: 'IDR 34.500.000' },
                          ],
                        },
                        {
                          title: 'Tier 2 : Index Creation (Number of Index 11-20)',
                          rows: [
                            { label: 'Main Connection Fee', value: 'IDR 37.500.000' },
                            { label: 'Additional Connection Fee', value: 'IDR 37.500.000' },
                          ],
                        },
                        {
                          title: 'Tier 3 : Index Creation (Number of Index 21-30)',
                          rows: [
                            { label: 'Main Connection Fee', value: 'IDR 40.500.000' },
                            { label: 'Additional Connection Fee', value: 'IDR 40.500.000' },
                          ],
                        },
                        {
                          title: 'Tier 4 : Index Creation (Number of Index 31-Unlimited)',
                          rows: [
                            { label: 'Main Connection Fee', value: 'IDR 45.000.000' },
                            { label: 'Additional Connection Fee', value: 'IDR 45.000.000' },
                          ],
                        },
                      ]}
                      distributionMethod='Direct & Indirect'
                    />
                    <ProductFeeCard
                      title='Foreign Company'
                      tables={[
                        {
                          title: 'Tier 1 : Index Creation (Number of Index 1-10)',
                          rows: [
                            { label: 'Main Connection Fee', value: 'USD 2.300' },
                            { label: 'Additional Connection Fee', value: 'USD 2.300' },
                          ],
                        },
                        {
                          title: 'Tier 2 : Index Creation (Number of Index 11-20)',
                          rows: [
                            { label: 'Main Connection Fee', value: 'USD 2.500' },
                            { label: 'Additional Connection Fee', value: 'USD 2.500' },
                          ],
                        },
                        {
                          title: 'Tier 3 : Index Creation (Number of Index 21-30)',
                          rows: [
                            { label: 'Main Connection Fee', value: 'USD 2.700' },
                            { label: 'Additional Connection Fee', value: 'USD 2.700' },
                          ],
                        },
                        {
                          title: 'Tier 4 : Index Creation (Number of Index 31-Unlimited)',
                          rows: [
                            { label: 'Main Connection Fee', value: 'USD 3.000' },
                            { label: 'Additional Connection Fee', value: 'USD 3.000' },
                          ],
                        },
                      ]}
                      distributionMethod='Direct & Indirect'
                    />
                  </div>
                </div>

                {/* Category 4 */}
                <div className='mb-8'>
                  <h3 className='text-2xl font-medium text-greyscale-10 mb-4'>Category 4</h3>
                  <p className='text-greyscale-8 mb-6'>
                    Usage purpose : The use of IDX Data Service is outside the scope of Categories 1-3
                  </p>
                  <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
                    <div className='bg-[#FCFCFD] border border-[#D0D5DD] rounded-2xl p-8 flex flex-col items-center'>
                      <h3 className='plabs-headline-semibold-24 text-[#0A64A2] mb-6 w-full text-left'>Local Company</h3>
                      <div className='text-center mb-8'>
                        <p className='text-greyscale-8 mb-4'>Please contact us for pricing</p>
                        <button className='bg-[#A33333] text-white plabs-title-medium-20 rounded-full py-4 px-6 hover:bg-[#8b2323] transition-colors'>
                          Contact Us
                        </button>
                      </div>
                    </div>
                    <div className='bg-[#FCFCFD] border border-[#D0D5DD] rounded-2xl p-8 flex flex-col items-center'>
                      <h3 className='plabs-headline-semibold-24 text-[#0A64A2] mb-6 w-full text-left'>
                        Foreign Company
                      </h3>
                      <div className='text-center mb-8'>
                        <p className='text-greyscale-8 mb-4'>Please contact us for pricing</p>
                        <button className='bg-[#A33333] text-white plabs-title-medium-20 rounded-full py-4 px-6 hover:bg-[#8b2323] transition-colors'>
                          Contact Us
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}
          {activeTab === 2 && (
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
