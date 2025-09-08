import { ProductFilter } from '../shared'
import { PRODUCT_ONE_TIME_PURCHASE_FILTERS } from '@/CONSTANT/DATA/PRODUCT_ONE_TIME_PURCHASE'

interface ProductOneTimePurchaseFilterProps {
  filters: Record<string, string[]>
  onFiltersChange: (filters: Record<string, string[]>) => void
}

const ProductOneTimePurchaseFilter = ({ filters, onFiltersChange }: ProductOneTimePurchaseFilterProps) => {
  return (
    <ProductFilter
      filters={filters}
      onFiltersChange={onFiltersChange}
      filterCategories={PRODUCT_ONE_TIME_PURCHASE_FILTERS}
      title='Product Filter'
    />
  )
}

export default ProductOneTimePurchaseFilter
