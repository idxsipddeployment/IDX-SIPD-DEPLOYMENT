import { useState } from 'react'

interface FAQItem {
  question: string
  answer: string
}

interface ComproAccordionProps {
  faqs: FAQItem[]
  title?: string
  showReadMoreButton?: boolean
  readMoreButtonText?: string
  onReadMoreClick?: () => void
  className?: string
  classNameTitle?: string
}

const ComproAccordion = ({
  faqs,
  title = 'Frequently Asked Questions',
  showReadMoreButton = false,
  readMoreButtonText = 'Read more FAQs',
  onReadMoreClick,
  className,
  classNameTitle,
}: ComproAccordionProps) => {
  const [activeFAQ, setActiveFAQ] = useState(0)

  return (
    <section className={`py-8 sm:py-12 lg:py-16 bg-white px-4 sm:px-6 lg:px-8 ${className}`}>
      <div className='max-w-4xl mx-auto'>
        <div className='text-center mb-6 sm:mb-8 lg:mb-12'>
          <h2
            className={`plabs-headline-medium-28 sm:plabs-headline-medium-32 lg:plabs-headline-medium-36 mb-2 sm:mb-4 ${classNameTitle}`}
          >
            {title}
          </h2>
        </div>

        <div className='space-y-2 sm:space-y-3 lg:space-y-4'>
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`border border-gray-200 overflow-hidden ${
                activeFAQ === index ? 'rounded-2xl sm:rounded-3xl' : 'rounded-full'
              }`}
            >
              <button
                className={`w-full px-3 sm:px-4 lg:px-6 py-2 sm:py-3 lg:py-4 text-left flex justify-between items-center transition-colors
                  ${activeFAQ === index ? 'cursor-default' : 'hover:bg-gray-50'}
                `}
                onClick={() => setActiveFAQ(activeFAQ === index ? -1 : index)}
                disabled={activeFAQ === index}
              >
                <span className='font-medium text-gray-800 text-xs sm:text-sm lg:text-base pr-2 sm:pr-4'>
                  {faq.question}
                </span>
                <span className='text-red-600 text-base sm:text-lg lg:text-xl flex-shrink-0'>
                  {activeFAQ === index ? '−' : '+'}
                </span>
              </button>
              {activeFAQ === index && (
                <div className='px-3 sm:px-4 lg:px-6 pb-3 sm:pb-4'>
                  <p className='text-gray-600 text-xs sm:text-sm lg:text-base'>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {showReadMoreButton && (
          <div className='text-center mt-4 sm:mt-6 lg:mt-8'>
            <button
              onClick={onReadMoreClick}
              className='bg-gray-800 text-white px-4 sm:px-6 lg:px-8 py-2 sm:py-3 rounded-full hover:bg-gray-700 transition-colors text-xs sm:text-sm lg:text-base'
            >
              {readMoreButtonText}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

export default ComproAccordion
