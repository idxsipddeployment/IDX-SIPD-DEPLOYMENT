import { ProductFilter } from '../shared'
import { PRODUCT_DATA_FILTERS } from '@/CONSTANT/DATA/PRODUCT_DATA'

interface ProductDataFilterProps {
  filters: Record<string, string[]>
  onFiltersChange: (filters: Record<string, string[]>) => void
}

const ProductDataFilter = ({ filters, onFiltersChange }: ProductDataFilterProps) => {
  return (
    <ProductFilter
      filters={filters}
      onFiltersChange={onFiltersChange}
      filterCategories={PRODUCT_DATA_FILTERS}
      title='Product Filter'
    />
  )
}

export default ProductDataFilter
