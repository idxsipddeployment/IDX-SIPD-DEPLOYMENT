import { useTranslation } from '@/hooks/useTranslation'
import Image from 'next/image'
import { useState } from 'react'
import Link from 'next/link'

export default function Header() {
  const { changeLocale, currentLocale } = useTranslation()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <header className='fixed top-0 left-0 right-0 bg-white py-4 shadow-sm z-50'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex justify-between items-center'>
          {/* Logo */}
          <div className='flex items-center space-x-4 lg:space-x-10'>
            <div className='flex items-center'>
              <Link href='/compro'>
                <Image
                  src='/logo.png'
                  alt='IDX Logo'
                  width={200}
                  height={72}
                  className='w-[120px] h-[43px] sm:w-[150px] sm:h-[54px] lg:w-[200px] lg:h-[72px] cursor-pointer'
                />
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className='hidden lg:flex space-x-8'>
              <Link href='/compro' className='text-gray-800 hover:text-red-600 transition-colors font-medium'>
                Home
              </Link>
              <Link href='/compro/about-us' className='text-gray-800 hover:text-red-600 transition-colors font-medium'>
                About Us
              </Link>
              <Link href='/compro/product' className='text-gray-800 hover:text-red-600 transition-colors font-medium'>
                Product
              </Link>
              <Link
                href='/compro/information'
                className='text-gray-800 hover:text-red-600 transition-colors font-medium'
              >
                Information
              </Link>
            </nav>
          </div>

          {/* Desktop Action Buttons */}
          <div className='hidden md:flex items-center space-x-4'>
            <div className='flex items-center space-x-2 mr-3'>
              <button
                onClick={() => changeLocale(currentLocale === 'en' ? 'id' : 'en')}
                className='text-gray-800 hover:text-red-600 transition-colors text-sm font-medium px-3 py-1 rounded-md hover:bg-gray-100'
              >
                {currentLocale === 'en' ? '🇬🇧 EN' : '🇮🇩 ID'}
              </button>
            </div>

            <button className='bg-red-600 text-white px-6 py-2 rounded-full hover:bg-red-700 transition-colors font-medium text-sm'>
              Login
            </button>
            <button className='bg-red-600 text-white px-6 py-2 rounded-full hover:bg-red-700 transition-colors font-medium text-sm'>
              Register
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className='md:hidden'>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className='text-gray-800 hover:text-red-600 transition-colors p-2'
            >
              <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                {isMobileMenuOpen ? (
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M6 18L18 6M6 6l12 12' />
                ) : (
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4 6h16M4 12h16M4 18h16' />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className='md:hidden mt-4 pb-4 border-t border-gray-200 bg-white'>
            <nav className='flex flex-col space-y-4 pt-4'>
              <Link
                href='/compro'
                className='text-gray-800 hover:text-red-600 transition-colors font-medium py-2 px-4 rounded-md hover:bg-gray-50'
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                href='/compro/about-us'
                className='text-gray-800 hover:text-red-600 transition-colors font-medium py-2 px-4 rounded-md hover:bg-gray-50'
                onClick={() => setIsMobileMenuOpen(false)}
              >
                About Us
              </Link>
              <Link
                href='/compro/product'
                className='text-gray-800 hover:text-red-600 transition-colors font-medium py-2 px-4 rounded-md hover:bg-gray-50'
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Product
              </Link>
              <Link
                href='/compro/information'
                className='text-gray-800 hover:text-red-600 transition-colors font-medium py-2 px-4 rounded-md hover:bg-gray-50'
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Information
              </Link>
            </nav>

            <div className='flex flex-col space-y-4 pt-4 border-t border-gray-200'>
              <div className='flex items-center justify-center px-4'>
                <button
                  onClick={() => changeLocale(currentLocale === 'en' ? 'id' : 'en')}
                  className='text-gray-800 hover:text-red-600 transition-colors text-sm font-medium px-3 py-2 rounded-md hover:bg-gray-50'
                >
                  {currentLocale === 'en' ? '🇬🇧 English' : '🇮🇩 Indonesia'}
                </button>
              </div>
              <div className='px-4 space-y-3'>
                <button
                  className='w-full bg-red-600 text-white px-6 py-3 rounded-full hover:bg-red-700 transition-colors font-medium'
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Login
                </button>
                <button
                  className='w-full bg-red-600 text-white px-6 py-3 rounded-full hover:bg-red-700 transition-colors font-medium'
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Register
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
