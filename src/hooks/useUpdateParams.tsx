import { useSearchParams } from 'next/navigation'
import { useRouter } from 'next/router'
import { useCallback, useEffect, useState } from 'react'

export const useUpdateParams = (): ((value: { [key: string]: any | undefined }) => void) => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [isRendered, setIsRendered] = useState(false)

  // Get a new searchParams string by merging the current
  // searchParams with a provided key/value pair
  const updateParams = useCallback(
    (value: { [key: string]: any | undefined }) => {
      if (!isRendered) return

      //@ts-ignore
      const params = new URLSearchParams(searchParams)

      const isEmpty = Object.keys(value).length === 0

      if (isEmpty) {
        params.forEach((_, key) => {
          params.delete(key)
        })
      } else {
        params.forEach((value, key) => {
          if (value !== '') {
            params.set(key, value)
          }
        })

        Object.entries(value).forEach(([key, val]) => {
          if (val !== undefined || val !== null || val !== '') {
            const isArray = Array.isArray(val)

            // Clear existing values for the key
            params.delete(key)

            if (isArray) {
              // Append each item in the array
              val.forEach((item: any) => {
                if (item !== '') {
                  params.append(key, item)
                }
              })
            } else {
              params.set(key, val)
            }
          } else {
            params.delete(key)
          }
        })
      }
      if (router.isReady) {
        // Use the resolved pathname instead of router.pathname to handle dynamic routes
        let resolvedPathname = router.pathname

        // Replace any [param] segments with their actual values from router.query
        Object.entries(router.query).forEach(([key, value]) => {
          if (key !== 'page' && key !== 'limit' && value) {
            resolvedPathname = resolvedPathname.replace(`[${key}]`, value as string)
          }
        })

        router.push(
          {
            pathname: resolvedPathname,
            search: params?.toString() ?? '',
          },
          undefined,
          { shallow: true },
        )
      }
    },
    [router, isRendered],
  )

  useEffect(() => {
    if (isRendered) return
    setIsRendered(true)
  }, [isRendered])

  return updateParams
}
