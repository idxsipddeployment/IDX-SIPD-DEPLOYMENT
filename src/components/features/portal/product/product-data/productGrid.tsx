import { ProductCard, ProductGrid } from '../shared'
import { DUMMY_PRODUCT_CARDS, PORTAL_PRODUCT_CARDS } from '@/CONSTANT/DATA/PRODUCT_DATA'

interface ProductDataGridProps {
  filters?: Record<string, string[]>
  isPortal?: boolean
}

const ProductDataGrid = ({ filters, isPortal = false }: ProductDataGridProps) => {
  // Use appropriate product data based on app type
  const productData = isPortal ? PORTAL_PRODUCT_CARDS : DUMMY_PRODUCT_CARDS

  return (
    <ProductGrid
      productData={productData}
      filters={filters}
      searchPlaceholder='Search Product'
      CardComponent={ProductCard}
    />
  )
}

export default ProductDataGrid
