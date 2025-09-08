import { Icons } from '@/components/ui/icons'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import CardBorder from '@/components/ui/card/cardBorder'

interface FilterOption {
  value: string
  label: string
}

interface FilterCategory {
  key: string
  title: string
  options: FilterOption[]
}

interface ProductFilterProps {
  filters: Record<string, string[]>
  onFiltersChange: (filters: Record<string, string[]>) => void
  filterCategories: FilterCategory[]
  title?: string
}

const ProductFilter = ({
  filters,
  onFiltersChange,
  filterCategories,
  title = 'Product Filter',
}: ProductFilterProps) => {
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

  return (
    <CardBorder className='w-[300px] flex flex-col gap-6 bg-greyscale-0 h-max'>
      {/* Header */}
      <div className='flex items-center gap-2'>
        <Icons.ContractIcon className='w-5 h-5 text-brand' />
        <div className='plabs-title-medium-14 text-greyscale-10'>{title}</div>
      </div>

      {/* Filter Options */}
      <Accordion type='multiple' defaultValue={filterCategories.map((filter) => filter.key)}>
        {filterCategories.map((filterCategory) => (
          <AccordionItem key={filterCategory.key} value={filterCategory.key} className='border-b-0'>
            <AccordionTrigger className='px-3 py-3 hover:no-underline'>
              <span className='plabs-title-medium-12 text-brand'>{filterCategory.title}</span>
            </AccordionTrigger>
            <AccordionContent className='px-3 pb-3'>
              <div className='space-y-2'>
                {filterCategory.options.map((option) => (
                  <label key={option.value} className='flex items-center gap-2 cursor-pointer'>
                    <input
                      type='checkbox'
                      checked={(filters[filterCategory.key] || []).includes(option.value)}
                      onChange={() => handleFilterToggle(filterCategory.key, option.value)}
                      className='w-4 h-4 text-brand bg-greyscale-2 border-greyscale-6 rounded focus:ring-brand'
                    />
                    <span className='plabs-body-regular-12 text-greyscale-8'>{option.label}</span>
                  </label>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </CardBorder>
  )
}

export default ProductFilter
