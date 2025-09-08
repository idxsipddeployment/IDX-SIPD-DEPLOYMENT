import React from 'react'

interface SectionTitleCardProps {
  title: string
}

const SectionTitleCard = ({ title }: SectionTitleCardProps) => (
  <div
    className='w-full px-4 sm:px-6 py-3 sm:py-4 rounded-lg mb-4'
    style={{ background: 'linear-gradient(90deg, #A33333 0%, #521A1A 100%)' }}
  >
    <div className='plabs-title-medium-16 sm:plabs-title-medium-20 text-white text-center sm:text-left'>{title}</div>
  </div>
)

export default SectionTitleCard
