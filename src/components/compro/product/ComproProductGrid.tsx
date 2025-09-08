import { useState, useMemo, ComponentType } from 'react'
import { Icons } from '@/components/ui/icons'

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

interface ComproProductGridProps {
  productData: Product[]
  filters?: Record<string, string[]>
  searchPlaceholder?: string
  CardComponent: ComponentType<ProductCardProps>
}

const ComproProductGrid = ({
  productData,
  filters,
  searchPlaceholder = 'Search Product',
  CardComponent,
}: ComproProductGridProps) => {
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
    <div className='w-full flex flex-col gap-4 sm:gap-6'>
      {/* Search Bar and Product Count */}
      <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4'>
        <div className='relative w-full sm:max-w-[500px]'>
          <input
            type='text'
            placeholder={searchPlaceholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className='w-full pl-8 sm:pl-10 pr-3 sm:pr-4 py-2 sm:py-3 border border-gray-300 rounded-lg bg-white text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base'
          />
          <Icons.Search className='absolute left-2 sm:left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-400' />
        </div>

        {/* Product Count */}
        <div className='flex sm:justify-end items-center'>
          <span className='text-xs sm:text-sm text-gray-600'>
            Showing {currentProducts.length} Products from {filteredProducts.length} Products
          </span>
        </div>
      </div>

      {/* Product Grid */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6'>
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
        <div className='flex justify-center items-center gap-2 sm:gap-3 mt-6 sm:mt-8'>
          {/* Previous Button */}
          <button
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full border flex items-center justify-center transition-all duration-200 ${
              currentPage === 1
                ? 'border-gray-300 bg-gray-100 cursor-not-allowed'
                : 'border-gray-400 bg-white hover:bg-gray-50 hover:border-gray-600'
            }`}
          >
            <Icons.ChevronLeft
              className={`w-4 h-4 sm:w-5 sm:h-5 ${currentPage === 1 ? 'text-gray-400' : 'text-gray-600'}`}
            />
          </button>

          {/* Page Numbers */}
          {getPaginationNumbers().map((page, index) => (
            <div key={index}>
              {page === '...' ? (
                <span className='px-2 sm:px-3 py-1 sm:py-2 text-gray-500 text-xs sm:text-sm'>...</span>
              ) : (
                <button
                  onClick={() => setCurrentPage(page as number)}
                  className={`px-2 sm:px-3 py-1 sm:py-2 transition-all duration-200 font-medium text-xs sm:text-sm ${
                    currentPage === page ? 'text-red-600 rounded-lg' : 'text-gray-600 hover:text-gray-800'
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
            className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full border flex items-center justify-center transition-all duration-200 ${
              currentPage === totalPages
                ? 'border-gray-300 bg-gray-100 cursor-not-allowed'
                : 'border-gray-400 bg-white hover:bg-gray-50 hover:border-gray-600'
            }`}
          >
            <Icons.ChevronRight
              className={`w-4 h-4 sm:w-5 sm:h-5 ${currentPage === totalPages ? 'text-gray-400' : 'text-gray-600'}`}
            />
          </button>
        </div>
      )}
    </div>
  )
}

export default ComproProductGrid
