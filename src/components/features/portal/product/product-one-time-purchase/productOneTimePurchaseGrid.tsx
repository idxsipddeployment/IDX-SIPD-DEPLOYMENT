import { ProductCard, ProductGrid } from '../shared'
import { PORTAL_ONE_TIME_PURCHASE_CARDS } from '@/CONSTANT/DATA/PRODUCT_ONE_TIME_PURCHASE'

interface ProductOneTimePurchaseGridProps {
  filters?: Record<string, string[]>
}

const ProductOneTimePurchaseGrid = ({ filters }: ProductOneTimePurchaseGridProps) => {
  return (
    <ProductGrid
      productData={PORTAL_ONE_TIME_PURCHASE_CARDS}
      filters={filters}
      searchPlaceholder='Search index'
      CardComponent={ProductCard}
    />
  )
}

export default ProductOneTimePurchaseGrid
