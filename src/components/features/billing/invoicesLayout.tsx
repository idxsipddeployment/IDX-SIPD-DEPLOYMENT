import { ReactNode } from 'react'
import { Icons } from '@/components/ui/icons'

interface InvoicesLayoutProps {
  children: ReactNode
  title?: string
  description?: string
}

const InvoicesLayout = ({ children, title = 'Invoice Data', description }: InvoicesLayoutProps) => {
  return <div className='flex flex-col gap-6'>{children}</div>
}

export default InvoicesLayout
