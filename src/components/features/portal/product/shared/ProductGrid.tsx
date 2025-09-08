import { useState, useMemo, ComponentType } from 'react'
import { Icons } from '@/components/ui/icons'
import CardBorder from '@/components/ui/card/cardBorder'

interface Product {
  id: number
  name: string
  description: string
  tags: string[]
  detailLink: string
}

interface ProductCardProps {
  id: number
  name: string
  description: string
  tags: string[]
  detailLink: string
}

interface ProductGridProps {
  productData: Product[]
  filters?: Record<string, string[]>
  searchPlaceholder?: string
  CardComponent: ComponentType<ProductCardProps>
}

const ProductGrid = ({
  productData,
  filters,
  searchPlaceholder = 'Search Product',
  CardComponent,
}: ProductGridProps) => {
  const [searchQuery, setSearchQuery] = useState('')
  const [currentPage, setCurrentPage] = useState(1)

  const filteredProducts = useMemo(() => {
    let products = productData

    // Apply search filter
    if (searchQuery) {
      products = products.filter(
        (product) =>
          product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase())),
      )
    }

    // Apply category filters
    if (filters) {
      Object.entries(filters).forEach(([filterKey, filterValues]) => {
        if (filterValues.length > 0) {
          products = products.filter((product) => {
            // Apply filter based on tags
            return filterValues.some((filterValue) =>
              product.tags.some((tag) => tag.toLowerCase().includes(filterValue.toLowerCase())),
            )
          })
        }
      })
    }

    return products
  }, [searchQuery, filters, productData])

  // Pagination logic
  const itemsPerPage = 9
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentProducts = filteredProducts.slice(startIndex, endIndex)

  // Generate pagination numbers
  const getPaginationNumbers = () => {
    const numbers = []
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) {
        numbers.push(i)
      }
    } else {
      if (currentPage <= 3) {
        numbers.push(1, 2, 3, '...', totalPages)
      } else if (currentPage >= totalPages - 2) {
        numbers.push(1, '...', totalPages - 2, totalPages - 1, totalPages)
      } else {
        numbers.push(1, '...', currentPage, '...', totalPages)
      }
    }
    return numbers
  }

  return (
    <CardBorder className='w-full flex flex-col gap-6 bg-greyscale-0'>
      {/* Search Bar */}
      <div className='flex flex-row items-center justify-between'>
        <div className='relative w-full max-w-[500px]'>
          <input
            type='text'
            placeholder={searchPlaceholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className='w-full pl-10 pr-4 py-3 border border-greyscale-4 rounded-lg bg-white plabs-body-regular-14 text-greyscale-8 placeholder-greyscale-6 focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent'
          />
          <Icons.Search className='absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-greyscale-6' />
        </div>

        {/* Product Count */}
        <div className='flex justify-end items-center'>
          <span className='plabs-body-regular-12 text-greyscale-8'>
            Showing {currentProducts.length} Products from {filteredProducts.length} Products
          </span>
        </div>
      </div>

      {/* Product Grid */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
        {currentProducts.map((product) => (
          <CardComponent
            key={product.id}
            id={product.id}
            name={product.name}
            description={product.description}
            tags={product.tags}
            detailLink={product.detailLink}
          />
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className='flex justify-center items-center gap-3 mt-8'>
          {/* Previous Button */}
          <button
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-200 ${
              currentPage === 1
                ? 'border-greyscale-3 bg-greyscale-1 cursor-not-allowed'
                : 'border-greyscale-6 bg-white hover:bg-greyscale-1 hover:border-greyscale-8'
            }`}
          >
            <Icons.ChevronLeft className={`w-5 h-5 ${currentPage === 1 ? 'text-greyscale-4' : 'text-greyscale-8'}`} />
          </button>

          {/* Page Numbers */}
          {getPaginationNumbers().map((page, index) => (
            <div key={index}>
              {page === '...' ? (
                <span className='px-3 py-2 text-greyscale-6 plabs-body-regular-14'>...</span>
              ) : (
                <button
                  onClick={() => setCurrentPage(page as number)}
                  className={`px-3 py-2 transition-all duration-200 plabs-body-medium-14 ${
                    currentPage === page ? 'text-greyscale-9' : 'text-greyscale-6 hover:text-greyscale-8'
                  }`}
                >
                  {page}
                </button>
              )}
            </div>
          ))}

          {/* Next Button */}
          <button
            onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-200 ${
              currentPage === totalPages
                ? 'border-greyscale-3 bg-greyscale-1 cursor-not-allowed'
                : 'border-greyscale-6 bg-white hover:bg-greyscale-1 hover:border-greyscale-8'
            }`}
          >
            <Icons.ChevronRight
              className={`w-5 h-5 ${currentPage === totalPages ? 'text-greyscale-4' : 'text-greyscale-8'}`}
            />
          </button>
        </div>
      )}
    </CardBorder>
  )
}

export default ProductGrid
