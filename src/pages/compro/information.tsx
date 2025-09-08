import { useState } from 'react'
import Layout from '@/components/compro/layout'
import ComproHero from '@/components/compro/shared/ComproHero'
import ComproAccordion from '@/components/compro/shared/ComproAccordion'
import { Icons } from '@/components/ui/icons'
import Link from 'next/link'

export default function InformationPage() {
  const [currentPage, setCurrentPage] = useState(1)

  const documents = [
    {
      id: 1,
      date: 'June 02, 2023',
      title: 'Manual book for registration IDX Data',
      downloadUrl: '/documents/manual-registration.pdf',
    },
    {
      id: 2,
      date: 'June 02, 2023',
      title: 'Manual book for Subscribe Product IDX Data',
      downloadUrl: '/documents/manual-subscribe.pdf',
    },
    {
      id: 3,
      date: 'June 02, 2023',
      title: 'Manual book for Market Data IDX',
      downloadUrl: '/documents/manual-market-data.pdf',
    },
    {
      id: 4,
      date: 'June 02, 2023',
      title: 'Manual book for Index License IDX',
      downloadUrl: '/documents/manual-index-license.pdf',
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

  const totalPages = 5

  const handleDownload = (url: string, title: string) => {
    // Simulate download functionality
    console.log(`Downloading: ${title}`)
    // In real implementation, this would trigger actual file download
  }

  const handleReadMoreClick = () => {
    // Handle read more functionality
    console.log('Read more FAQs clicked')
  }

  return (
    <Layout>
      {/* Hero Section with Background Image */}
      <ComproHero title='Information & FaQ' subtitle='' />

      {/* Information Section */}
      <section className='py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8'>
        <div className='max-w-6xl mx-auto'>
          <div className='mb-6 sm:mb-8'>
            <h2 className='plabs-display-bold-36 sm:plabs-display-bold-42 lg:plabs-display-bold-54 text-brand'>
              Information
            </h2>
          </div>

          {/* Document List */}
          <div className='space-y-0 mb-8 sm:mb-12'>
            {documents.map((doc, index) => (
              <div key={doc.id}>
                <div className='flex flex-col sm:flex-row sm:items-center justify-between py-4 sm:py-6 lg:py-8 px-0 border-b border-gray-200'>
                  <div className='flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 lg:gap-8 mb-3 sm:mb-0'>
                    <span className='text-sm sm:text-base lg:text-lg xl:text-xl text-gray-600 font-normal min-w-[200px] sm:min-w-[240px]'>
                      {doc.date}
                    </span>
                    <span className='text-sm sm:text-base lg:text-lg xl:text-xl text-black font-normal'>
                      {doc.title}
                    </span>
                  </div>
                  <button
                    onClick={() => handleDownload(doc.downloadUrl, doc.title)}
                    className='bg-white border border-red-600 text-brand px-4 sm:px-6 py-2 sm:py-3 rounded-full hover:bg-red-50 transition-colors text-sm sm:text-base font-normal min-w-[100px] sm:min-w-[120px]'
                  >
                    Download
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className='flex justify-center items-center gap-4 sm:gap-6'>
            {/* Previous Button */}
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full border flex items-center justify-center transition-all duration-200 ${
                currentPage === 1
                  ? 'border-gray-300 bg-gray-100 cursor-not-allowed'
                  : 'border-gray-300 bg-white hover:bg-gray-50'
              }`}
            >
              <Icons.ChevronLeft
                className={`w-3 h-3 sm:w-4 sm:h-4 ${currentPage === 1 ? 'text-gray-400' : 'text-gray-600'}`}
              />
            </button>

            {/* Page Numbers */}
            <div className='flex items-center gap-2 sm:gap-3'>
              {[1, 2, 3, '...', 5].map((page, index) => (
                <div key={index}>
                  {page === '...' ? (
                    <span className='px-2 sm:px-3 py-1 sm:py-2 text-gray-500 text-xs sm:text-sm'>...</span>
                  ) : (
                    <button
                      onClick={() => setCurrentPage(page as number)}
                      className={`px-2 sm:px-3 py-1 sm:py-2 transition-all duration-200 font-medium text-xs sm:text-sm ${
                        currentPage === page
                          ? 'text-gray-900 font-medium'
                          : 'text-gray-600 font-light hover:text-gray-800'
                      }`}
                    >
                      {page}
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Next Button */}
            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full border flex items-center justify-center transition-all duration-200 ${
                currentPage === totalPages
                  ? 'border-gray-300 bg-gray-100 cursor-not-allowed'
                  : 'border-gray-900 bg-white hover:bg-gray-50'
              }`}
            >
              <Icons.ChevronRight
                className={`w-3 h-3 sm:w-4 sm:h-4 ${currentPage === totalPages ? 'text-gray-400' : 'text-gray-900'}`}
              />
            </button>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <ComproAccordion
        faqs={faqs}
        title='Frequently Asked Questions'
        showReadMoreButton={false}
        classNameTitle='plabs-display-bold-36 sm:plabs-display-bold-44 lg:plabs-display-bold-54 !text-brand'
      />
    </Layout>
  )
}
