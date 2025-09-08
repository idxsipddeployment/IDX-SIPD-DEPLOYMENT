import React from 'react'

interface DataProvidedGridProps {
  items: string[]
}

const DataProvidedGrid = ({ items }: DataProvidedGridProps) => (
  <div className='w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4'>
    {items.map((item, i) => (
      <div
        key={i}
        className='flex items-center gap-2 bg-gradient-to-b from-[#F9FAFB] to-[#F3F6F9] rounded-xl px-3 sm:px-4 py-2 sm:py-3 border border-[#F2F4F7]'
      >
        <span className='inline-block w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full bg-brand flex-shrink-0'></span>
        <span className='text-greyscale-10 text-xs sm:text-sm font-medium break-words'>{item}</span>
      </div>
    ))}
  </div>
)

export default DataProvidedGrid
