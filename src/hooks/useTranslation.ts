import { useRouter } from 'next/router'

export function useTranslation() {
  const router = useRouter()

  const changeLocale = (newLocale: string) => {
    router.push(router.pathname, router.asPath, { locale: newLocale })
  }

  const currentLocale = router.locale || 'en'

  return {
    changeLocale,
    currentLocale,
    locales: ['en', 'id'],
  }
}
