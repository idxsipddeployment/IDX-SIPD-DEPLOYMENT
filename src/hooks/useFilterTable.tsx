import { useMemo } from 'react'
import { useSearchParams, useRouter, usePathname } from 'next/navigation'
import { useUpdateParams } from './useUpdateParams'
import { castToNumberOrKeepString } from '@/lib/cast'

const initialValues = {
  page: 1,
  limit: 10,
  sort: '',
  order: '',
  search: undefined,
}

export const useFilterTable = ({
  name,
  filterKeys,
  filterArray,
  defaultValues = initialValues,
  persistPage = false,
}: any) => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const setParams = useUpdateParams()

  const getValueFromSearchParams = (key: string, preserveArrayStructure: boolean = false) => {
    const values = searchParams.getAll(key).map((v: string) => castToNumberOrKeepString(v))
    if (key.includes('search')) {
      return searchParams.get(key)
    }
    if (!values.length) return undefined
    return values.length > 1 || preserveArrayStructure ? values : values[0]
  }

  const params = useMemo(() => {
    const getSearchParamValue = (key: string, asArray: boolean = false) => getValueFromSearchParams(key, asArray)

    const filterDefault = { ...defaultValues }
    const filterParams: Record<string, any> = {}
    const filterValues: Record<string, any> = {}

    Object.keys(defaultValues).forEach((defaultKey) => {
      const paramKey = name ? `${defaultKey}_${name}` : defaultKey
      const value = getSearchParamValue(paramKey)
      filterDefault[defaultKey] = value ?? defaultValues[defaultKey]
      filterParams[defaultKey] = value ?? defaultValues[defaultKey]
    })

    filterKeys?.forEach((defaultKey: any) => {
      const paramKey = name ? `${defaultKey}_${name}` : defaultKey
      const value = getSearchParamValue(paramKey, filterArray?.includes(defaultKey))
      filterValues[defaultKey] = value
      filterParams[defaultKey] = value
    })

    return { filterParams, filterDefault, filterValues }
  }, [searchParams.toString(), filterKeys, defaultValues, name, filterArray])

  const saveFilter = (filterParams: any) => {
    const filters: Record<string, any> = {}
    Object.entries(filterParams).forEach(([defaultKey, value]) => {
      if (filterKeys && !filterKeys.includes(defaultKey)) return
      const key = name ? `${defaultKey}_${name}` : defaultKey
      filters[key] = value
    })
    if (persistPage) {
      filters[name ? `page_${name}` : 'page'] = 1
    }
    setParams(filters)
  }

  const resetFilter = () => {
    const defaultQuery: Record<string, any> = {}
    if (params?.filterDefault) {
      Object.entries(params.filterDefault).forEach(([key, value]) => {
        if (value && key !== 'page' && key !== 'limit') {
          defaultQuery[key] = value
        }
      })
    }
    const queryString = new URLSearchParams(defaultQuery).toString()
    router.push(queryString ? `${pathname}?${queryString}` : pathname)
  }

  return {
    filterValues: params?.filterValues,
    filter: params?.filterParams,
    saveFilter,
    resetFilter,
  }
}
