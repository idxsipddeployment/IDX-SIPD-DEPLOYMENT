import { useState } from 'react'
import Layout from '@/components/compro/layout'
import { Icons } from '@/components/ui/icons'
import Link from 'next/link'

export default function InquiryPage() {
  const [formData, setFormData] = useState({
    name: '',
    companyName: '',
    email: '',
    country: '',
    message: '',
  })

  const [selectedCountry, setSelectedCountry] = useState('')

  const countries = [
    'Indonesia',
    'Malaysia',
    'Singapore',
    'Thailand',
    'Philippines',
    'Vietnam',
    'United States',
    'United Kingdom',
    'Australia',
    'Japan',
    'South Korea',
    'China',
    'India',
  ]

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    // Handle form submission logic here
  }

  return (
    <Layout>
      {/* Hero Section */}
      <section className='py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8'>
        <div className='max-w-6xl mx-auto'>
          <div className='mb-8 sm:mb-12 lg:mb-16'>
            <h1 className='plabs-headline-semibold-28 sm:plabs-headline-semibold-32 lg:plabs-headline-semibold-36 text-greyscale-9 mb-4 sm:mb-6'>
              Contact Us
            </h1>
            <p className='plabs-body-regular-16 sm:plabs-body-regular-18 lg:plabs-body-regular-20 text-greyscale-8'>
              Need assistance with your needs?
            </p>
          </div>

          {/* Contact Form */}
          <div className='mx-auto'>
            <form onSubmit={handleSubmit} className='space-y-6 sm:space-y-8'>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6'>
                {/* Name Field */}
                <div className='space-y-2 sm:space-y-3'>
                  <label className='flex items-center gap-2 text-sm sm:text-base font-normal text-gray-900'>
                    <span className='text-brand'>*</span>
                    Name
                  </label>
                  <input
                    type='text'
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder='Please insert your name here'
                    className='w-full px-3 sm:px-4 py-2 sm:py-3 border-b border-gray-300 bg-transparent text-gray-900 placeholder-gray-500 focus:outline-none focus:border-brand transition-colors text-sm sm:text-base'
                    required
                  />
                </div>

                {/* Company Name Field */}
                <div className='space-y-2 sm:space-y-3'>
                  <label className='flex items-center gap-2 text-sm sm:text-base font-normal text-gray-900'>
                    <span className='text-brand'>*</span>
                    Company Name
                  </label>
                  <input
                    type='text'
                    value={formData.companyName}
                    onChange={(e) => handleInputChange('companyName', e.target.value)}
                    placeholder='Please insert your company here'
                    className='w-full px-3 sm:px-4 py-2 sm:py-3 border-b border-gray-300 bg-transparent text-gray-900 placeholder-gray-500 focus:outline-none focus:border-brand transition-colors text-sm sm:text-base'
                    required
                  />
                </div>

                {/* Email Field */}
                <div className='space-y-2 sm:space-y-3'>
                  <label className='flex items-center gap-2 text-sm sm:text-base font-normal text-gray-900'>
                    <span className='text-brand'>*</span>
                    Email
                  </label>
                  <input
                    type='email'
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder='Please insert your email here'
                    className='w-full px-3 sm:px-4 py-2 sm:py-3 border-b border-gray-300 bg-transparent text-gray-900 placeholder-gray-500 focus:outline-none focus:border-brand transition-colors text-sm sm:text-base'
                    required
                  />
                </div>

                {/* Country Field */}
                <div className='space-y-2 sm:space-y-3'>
                  <label className='flex items-center gap-2 text-sm sm:text-base font-normal text-gray-900'>
                    <span className='text-brand'>*</span>
                    Country
                  </label>
                  <div className='relative'>
                    <select
                      value={selectedCountry}
                      onChange={(e) => setSelectedCountry(e.target.value)}
                      className='w-full px-3 sm:px-4 py-2 sm:py-3 border-b border-gray-300 bg-transparent text-gray-900 focus:outline-none focus:border-brand transition-colors appearance-none text-sm sm:text-base'
                      required
                    >
                      <option value='' disabled>
                        Please choose your Country
                      </option>
                      {countries.map((country) => (
                        <option key={country} value={country}>
                          {country}
                        </option>
                      ))}
                    </select>
                    <div className='absolute right-0 top-1/2 transform -translate-y-1/2 pointer-events-none'>
                      <Icons.ChevronDown className='w-3 h-3 sm:w-4 sm:h-4 text-gray-500' />
                    </div>
                  </div>
                </div>
              </div>

              {/* Message Field */}
              <div className='space-y-2 sm:space-y-3'>
                <label className='flex items-center gap-2 text-sm sm:text-base font-normal text-gray-900'>
                  <span className='text-brand'>*</span>
                  Messages
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => handleInputChange('message', e.target.value)}
                  placeholder='Please tell us what you need here'
                  rows={6}
                  className='w-full px-3 sm:px-4 py-2 sm:py-3 border-b border-gray-300 bg-transparent text-gray-900 placeholder-gray-500 focus:outline-none focus:border-brand transition-colors resize-none text-sm sm:text-base'
                  required
                />
              </div>

              {/* Submit Button */}
              <div className='flex justify-center pt-6 sm:pt-8'>
                <button
                  type='submit'
                  className='bg-brand text-white px-6 sm:px-8 py-2 sm:py-3 rounded-full hover:bg-red-700 transition-colors font-medium text-sm sm:text-base'
                >
                  Submit Inquiry
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </Layout>
  )
}
