import { ProductFilter } from '../shared'
import { PRODUCT_INDEX_LICENSE_FILTERS } from '@/CONSTANT/DATA/PRODUCT_INDEX_LICENSE'

interface ProductIndexLicenseFilterProps {
  filters: Record<string, string[]>
  onFiltersChange: (filters: Record<string, string[]>) => void
}

const ProductIndexLicenseFilter = ({ filters, onFiltersChange }: ProductIndexLicenseFilterProps) => {
  return (
    <ProductFilter
      filters={filters}
      onFiltersChange={onFiltersChange}
      filterCategories={PRODUCT_INDEX_LICENSE_FILTERS}
      title='Product Filter'
    />
  )
}

export default ProductIndexLicenseFilter
