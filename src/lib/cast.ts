import { toast } from '@/components/ui/alert/toast'

export function castToNumberOrKeepString(value: string) {
  const number = Number(value)
  return isNaN(number) ? value : number
}

export const formatCurrency = (amount: number = 0, currency = 'IDR', locale = 'id-ID') => {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency,
  }).format(amount)
}

export const formatError = (errorData: any) => {
  if (typeof errorData === 'object' && errorData !== null) {
    // Handle case where error is an object with dynamic keys
    Object.entries(errorData).forEach(([key, value]) => {
      toast.error({
        title: 'Please check your data and try again',
        body: `${key}: ${value}`,
      })
    })
  } else if (typeof errorData === 'string') {
    // Handle string error message
    toast.error({ title: errorData })
  } else {
    // Fallback error message
    toast.error({ title: 'An error occurred' })
  }
}
