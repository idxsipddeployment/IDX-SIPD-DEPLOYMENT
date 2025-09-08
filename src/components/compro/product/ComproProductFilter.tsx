import { useState } from 'react'
import { Icons } from '@/components/ui/icons'

interface FilterOption {
  value: string
  label: string
}

interface FilterCategory {
  key: string
  title: string
  options: FilterOption[]
}

interface ComproProductFilterProps {
  filters: Record<string, string[]>
  onFiltersChange: (filters: Record<string, string[]>) => void
  filterCategories: FilterCategory[]
  title?: string
}

const ComproProductFilter = ({
  filters,
  onFiltersChange,
  filterCategories,
  title = 'Product Filter',
}: ComproProductFilterProps) => {
  const [expandedCategories, setExpandedCategories] = useState<string[]>(filterCategories.map((cat) => cat.key))

  const handleFilterToggle = (filterKey: string, optionValue: string) => {
    const currentFilters = filters[filterKey] || []
    const newFilters = currentFilters.includes(optionValue)
      ? currentFilters.filter((value) => value !== optionValue)
      : [...currentFilters, optionValue]

    onFiltersChange({
      ...filters,
      [filterKey]: newFilters,
    })
  }

  const toggleCategory = (categoryKey: string) => {
    setExpandedCategories((prev) =>
      prev.includes(categoryKey) ? prev.filter((key) => key !== categoryKey) : [...prev, categoryKey],
    )
  }

  return (
    <div className='w-full lg:w-80'>
      {/* Header - Dark Red Background */}
      <div
        className='px-4 sm:px-6 py-3 sm:py-4 rounded-lg'
        style={{
          background: 'linear-gradient(90deg, #A33333 0%, #521A1A 100%)',
        }}
      >
        <div className='plabs-title-medium-12 sm:plabs-title-medium-14 text-white'>{title}</div>
      </div>

      {/* Filter Categories - Black Background with White Sections */}
      <div className='mt-3 sm:mt-4 space-y-1 sm:space-y-2'>
        {filterCategories.map((filterCategory) => (
          <div key={filterCategory.key} className='bg-white overflow-hidden'>
            <button
              onClick={() => toggleCategory(filterCategory.key)}
              className='w-full flex justify-between items-center px-3 sm:px-4 py-2 sm:py-3 text-left rounded-lg bg-greyscale-0.5 border border-greyscale-3 transition-colors'
            >
              <span className='font-medium text-red-800 text-xs sm:text-sm'>{filterCategory.title}</span>
              <Icons.ChevronDown className='w-3 h-3 sm:w-4 sm:h-4 text-black' />
            </button>

            {expandedCategories.includes(filterCategory.key) && (
              <div className='px-3 sm:px-4 pb-3 sm:pb-4 space-y-1 sm:space-y-2 mt-3 sm:mt-4'>
                {filterCategory.options.map((option) => (
                  <label key={option.value} className='flex items-center gap-2 sm:gap-3 cursor-pointer'>
                    <input
                      type='checkbox'
                      checked={(filters[filterCategory.key] || []).includes(option.value)}
                      onChange={() => handleFilterToggle(filterCategory.key, option.value)}
                      className='w-3 h-3 sm:w-4 sm:h-4 text-red-800 bg-white border-gray-300 rounded focus:ring-red-300'
                    />
                    <span className='text-xs sm:text-sm text-gray-800'>{option.label}</span>
                  </label>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default ComproProductFilter
