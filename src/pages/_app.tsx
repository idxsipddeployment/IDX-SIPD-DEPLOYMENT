import '@/styles/globals.css'
import { NextPage } from 'next'
import { ReactNode } from 'react'

import type { AppProps } from 'next/app'
import { QueryProvider } from '@/contexts/query'
import { Toaster } from 'sonner'
import RouteGuard from '@/config/routeGuard'
import { NextIntlClientProvider } from 'next-intl'
import { useRouter } from 'next/router'

type Page<P = {}> = NextPage<P> & {
  getLayout?: (page: ReactNode) => ReactNode
}

type Props = AppProps & {
  Component: Page
}

export default function App({ Component, pageProps }: Props) {
  const router = useRouter()
  const locale = router.locale || 'en'

  // Load messages based on locale
  const getLayout = Component.getLayout ?? ((page: ReactNode) => page)

  return (
    <NextIntlClientProvider locale={locale}>
      <QueryProvider>
        <RouteGuard>{getLayout(<Component {...pageProps} />)}</RouteGuard>
      </QueryProvider>
      <Toaster position='top-right' />
    </NextIntlClientProvider>
  )
}
