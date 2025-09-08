import { UseQueryResult, useQuery } from '@tanstack/react-query'
import { useFilterTable } from '../hooks/useFilterTable'
import { AxiosResponse } from 'axios'
import apiClient from './apiClient'

export interface UseTableQueryOptions {
  name?: string
  filterKeys?: string[]
  path: string
  key: (string | number)[]
  enabled?: boolean
  params?: Record<string, any>
}

interface UseTableQueryReturn<T> {
  dataQuery: UseQueryResult<AxiosResponse<T>, unknown>
  data: T | undefined
  isFetching: boolean
  isLoading: boolean
}

// Helper to append parameters to URL
const appendQueryParams = (url: URL, params: Record<string, any>) => {
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && (value || value === 0)) {
      if (Array.isArray(value)) {
        value.forEach((item) => url.searchParams.append(key, item))
      } else {
        url.searchParams.append(key, value === 0 ? '0' : value.toString())
      }
    }
  })
}

export const useTableQuery = <T,>({
  name,
  filterKeys,
  path,
  key,
  enabled = true,
  params = {},
}: UseTableQueryOptions): UseTableQueryReturn<T> => {
  const { filter } = useFilterTable({ name, filterKeys })

  // Merge filter and params (params take precedence if keys conflict)
  const mergedParams = { ...filter, ...params }

  const dataQuery = useQuery({
    queryKey: [...key, mergedParams],
    queryFn: () => {
      const url = new URL(process.env.NEXT_PUBLIC_API_URL + path)
      appendQueryParams(url, mergedParams)
      return apiClient.get<T>(url.href)
    },
    placeholderData: (previousData) => previousData,
    enabled,
  })

  return {
    dataQuery,
    data: dataQuery.data?.data,
    isFetching: dataQuery.isFetching,
    isLoading: dataQuery.isLoading,
  }
}
