import { useRef, useMemo, useCallback } from 'react'
import { useSearchParams } from 'next/navigation'
import debounce from 'debounce'

import { cn } from '@/lib/utils'
import { Icons } from '../../icons'
import { useUpdateParams } from '@/hooks/useUpdateParams'
import { Input } from '../../form/input'

const TableSearch = ({ placeholder, name, className, ...rest }: React.InputHTMLAttributes<HTMLInputElement>) => {
  const ref = useRef<HTMLInputElement>(null)
  const searchParams = useSearchParams()
  const setParams = useUpdateParams()

  const searchName = name ? `search_${name}` : 'search'
  const pageKey = name ? `page_${name}` : 'page'
  const value = searchParams.get(searchName) ?? ''

  // Memoize the debounced search handler to avoid re-creating it on every render.
  const handleSearch = useMemo(
    () =>
      debounce((e: React.ChangeEvent<HTMLInputElement>) => {
        setParams({ [searchName]: e.target.value, [pageKey]: '1' })
      }, 500),
    [searchName, pageKey, setParams],
  )

  // Clear search input and reset page parameter
  const clearSearch = useCallback(() => {
    if (ref.current) {
      ref.current.value = ''
    }
    setParams({ [searchName]: '', [pageKey]: '1' })
  }, [searchName, pageKey, setParams])

  return (
    <div className='relative sm:min-w-[456px]'>
      <Input
        {...rest}
        ref={ref}
        className={cn('pr-9', className)}
        placeholder={placeholder ?? 'Search'}
        onChange={handleSearch}
        defaultValue={value}
      />
      {value ? (
        <button type='button' onClick={clearSearch} className='text-greyscale-6 absolute top-3.5 right-3'>
          <Icons.X className='w-4 h-4' />
        </button>
      ) : (
        <span className='absolute top-[13px] right-3 cursor-auto select-none text-greyscale-6'>
          <Icons.Search className='w-4 h-4' />
        </span>
      )}
    </div>
  )
}

export default TableSearch
