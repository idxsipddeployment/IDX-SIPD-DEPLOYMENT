import { ProductGrid } from '../shared'
import ProductIndexLicenseCard from './productIndexLicenseCard'
import { PORTAL_PRODUCT_INDEX_LICENSE_CARDS } from '@/CONSTANT/DATA/PRODUCT_INDEX_LICENSE'

interface ProductIndexLicenseGridProps {
  filters?: Record<string, string[]>
}

const ProductIndexLicenseGrid = ({ filters }: ProductIndexLicenseGridProps) => {
  return (
    <ProductGrid
      productData={PORTAL_PRODUCT_INDEX_LICENSE_CARDS}
      filters={filters}
      searchPlaceholder='Search index'
      CardComponent={ProductIndexLicenseCard}
    />
  )
}

export default ProductIndexLicenseGrid
