import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { accessTokenStore } from '@/store'

const publicRoute = ['/auth/login', '/auth/forgot-password', '/auth/reset-password', '/403', '/404', '/500', '/502']

export default function RouteGuard({ children }: any) {
  // const router = useRouter()
  // const pathname = router.pathname
  // const [isLoading, setIsLoading] = useState(false)
  // const accessToken = accessTokenStore.getState()

  // const pathIsPublic = publicRoute.indexOf(pathname) !== -1

  // useEffect(() => {
  //   if (!accessToken && !pathIsPublic) {
  //     router.push('/auth/login')
  //   } else if (accessToken && pathname.includes('/auth')) {
  //     router.push('/')
  //   }
  // }, [accessToken, pathname])

  // useEffect(() => {
  //   // Show the loader when navigating between pages
  //   const handleStart = () => setIsLoading(true)
  //   const handleComplete = () => setIsLoading(false)

  //   router.events.on('routeChangeStart', handleStart)
  //   router.events.on('routeChangeComplete', handleComplete)

  //   return () => {
  //     // Clean up event listeners
  //     router.events.off('routeChangeStart', handleStart)
  //     router.events.off('routeChangeComplete', handleComplete)
  //   }
  // }, [])

  return children
}
