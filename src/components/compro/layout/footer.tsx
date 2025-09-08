import { useTranslation } from '@/hooks/useTranslation'
import Image from 'next/image'
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className='bg-gray-900 text-white'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12'>
        {/* Mobile Layout */}
        <div className='lg:hidden space-y-6'>
          {/* Logo and Description */}
          <div className='space-y-4'>
            <div className='flex justify-center'>
              <Link href='/compro'>
                <Image
                  src='/logo.png'
                  alt='IDX Logo'
                  width={200}
                  height={72}
                  className='w-[150px] h-[54px] sm:w-[200px] sm:h-[72px] cursor-pointer'
                />
              </Link>
            </div>
            <p className='text-white text-sm text-center'>
              Comprehensive capital market data solutions through advanced technology and seamless integration.
            </p>
            <div className='flex justify-center'>
              <Link
                href='/compro/inquiry'
                className='bg-white text-gray-900 px-6 py-2 rounded-full hover:bg-gray-100 transition-colors font-medium text-sm'
              >
                Contact Us
              </Link>
            </div>
          </div>

          {/* Navigation Links */}
          <div className='space-y-4 border-t border-gray-700 pt-4'>
            <div className='grid grid-cols-2 gap-4 text-center'>
              <Link href='/compro' className='text-gray-300 hover:text-white transition-colors font-medium'>
                Home
              </Link>
              <Link href='/compro/product' className='text-gray-300 hover:text-white transition-colors font-medium'>
                Product
              </Link>
              <Link href='/compro/about-us' className='text-gray-300 hover:text-white transition-colors font-medium'>
                About Us
              </Link>
              <Link href='/compro/information' className='text-gray-300 hover:text-white transition-colors font-medium'>
                Information
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div className='space-y-4 border-t border-gray-700 pt-4 text-center'>
            <div className='space-y-2'>
              <p className='text-white font-medium'>+6281181150515</p>
              <p className='text-gray-300 text-sm'>
                Gedung Bursa Efek Indonesia, Tower 1, Lantai 6<br />
                Jl. Jend. Sudirman Kav 52-53
                <br />
                Jakarta Selatan 12190, Indonesia
              </p>
            </div>
          </div>

          {/* Social Media */}
          <div className='flex justify-center space-x-4 border-t border-gray-700 pt-4'>
            <a href='#' className='text-gray-300 hover:text-white transition-colors'>
              <svg className='w-5 h-5' fill='currentColor' viewBox='0 0 24 24'>
                <path d='M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z' />
              </svg>
            </a>
            <a href='#' className='text-gray-300 hover:text-white transition-colors'>
              <svg className='w-5 h-5' fill='currentColor' viewBox='0 0 24 24'>
                <path d='M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5A4.25 4.25 0 0 0 20.5 16.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5zm4.25 3.25a5.25 5.25 0 1 1 0 10.5a5.25 5.25 0 0 1 0-10.5zm0 1.5a3.75 3.75 0 1 0 0 7.5a3.75 3.75 0 0 0 0-7.5zm5.25.75a1.25 1.25 0 1 1-2.5 0a1.25 1.25 0 0 1 2.5 0z' />
              </svg>
            </a>
            <a href='#' className='text-gray-300 hover:text-white transition-colors'>
              <svg className='w-5 h-5' fill='currentColor' viewBox='0 0 24 24'>
                <path d='M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z' />
              </svg>
            </a>
            <a href='#' className='text-gray-300 hover:text-white transition-colors'>
              <svg className='w-5 h-5' fill='currentColor' viewBox='0 0 24 24'>
                <path d='M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z' />
              </svg>
            </a>
          </div>

          {/* Bottom Section */}
          <div className='flex flex-col space-y-4 border-t border-gray-700 pt-4 text-center'>
            <p className='text-white text-sm font-medium'>PT Bursa Efek Indonesia</p>
            <div className='flex flex-col space-y-2'>
              <Link href='/compro/privacy-policy' className='text-gray-300 text-sm hover:text-white transition-colors'>
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>

        {/* Desktop Layout */}
        <div className='hidden lg:grid grid-cols-1 md:grid-cols-3 gap-8'>
          <div className='space-y-4'>
            <div className='flex items-center space-x-3'>
              <Link href='/compro'>
                <Image
                  src='/logo.png'
                  alt='IDX Logo'
                  width={200}
                  height={72}
                  className='w-[200px] h-[72px] cursor-pointer'
                />
              </Link>
            </div>
            <p className='text-gray-300 text-sm pb-4'>
              Comprehensive capital market data solutions through advanced technology and seamless integration.
            </p>
            <Link
              href='/compro/inquiry'
              className='bg-white text-gray-900 px-6 py-2 rounded-full hover:bg-gray-100 transition-colors font-medium text-sm'
            >
              Contact Us
            </Link>
          </div>

          <div className='space-y-4 border-t border-gray-700 pt-4'>
            <div className='grid grid-cols-2 gap-4'>
              <Link href='/compro' className='text-gray-300 hover:text-white transition-colors font-medium'>
                Home
              </Link>
              <Link href='/compro/product' className='text-gray-300 hover:text-white transition-colors font-medium'>
                Product
              </Link>
              <Link href='/compro/about-us' className='text-gray-300 hover:text-white transition-colors font-medium'>
                About Us
              </Link>
              <Link href='/compro/information' className='text-gray-300 hover:text-white transition-colors font-medium'>
                Information
              </Link>
            </div>
          </div>

          <div className='space-y-4 border-t border-gray-700 pt-4'>
            <div className='space-y-2'>
              <p className='text-white font-medium'>+6281181150515</p>
              <p className='text-gray-300 text-sm'>
                Gedung Bursa Efek Indonesia, Tower 1, Lantai 6<br />
                Jl. Jend. Sudirman Kav 52-53
                <br />
                Jakarta Selatan 12190, Indonesia
              </p>
            </div>

            <div className='flex space-x-4 border-t border-gray-700 pt-4 !mt-8'>
              <a href='#' className='text-gray-300 hover:text-white transition-colors'>
                <svg className='w-5 h-5' fill='currentColor' viewBox='0 0 24 24'>
                  <path d='M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z' />
                </svg>
              </a>
              <a href='#' className='text-gray-300 hover:text-white transition-colors'>
                <svg className='w-5 h-5' fill='currentColor' viewBox='0 0 24 24'>
                  <path d='M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5A4.25 4.25 0 0 0 20.5 16.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5zm4.25 3.25a5.25 5.25 0 1 1 0 10.5a5.25 5.25 0 0 1 0-10.5zm0 1.5a3.75 3.75 0 1 0 0 7.5a3.75 3.75 0 0 0 0-7.5zm5.25.75a1.25 1.25 0 1 1-2.5 0a1.25 1.25 0 0 1 2.5 0z' />
                </svg>
              </a>
              <a href='#' className='text-gray-300 hover:text-white transition-colors'>
                <svg className='w-5 h-5' fill='currentColor' viewBox='0 0 24 24'>
                  <path d='M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z' />
                </svg>
              </a>
              <a href='#' className='text-gray-300 hover:text-white transition-colors'>
                <svg className='w-5 h-5' fill='currentColor' viewBox='0 0 24 24'>
                  <path d='M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z' />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Desktop Bottom Section */}
        <div className='hidden lg:flex justify-between items-center border-t border-gray-700 pt-4 mt-12'>
          <p className='text-white text-sm font-medium'>PT Bursa Efek Indonesia</p>
          <div className='flex space-x-4'>
            <Link href='/compro/privacy-policy' className='text-gray-300 text-sm hover:text-white transition-colors'>
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
