import * as React from 'react'

import { cn } from '@/lib/utils'

const green = ['done', 'approved', 'success', 'completed']
const red = ['complicated', 'unpaid', 'need report', 'declined']
const blue = ['program', 'under review']
const yellow = ['on progress', 'discussion', 'waiting approval', 'waiting payment']

const getBadgeColor = (status?: string) => {
  if (!status) return 'badge'
  if (green.includes(status.toLowerCase())) return 'badge badge-outline-green'
  if (red.includes(status.toLowerCase())) return 'badge badge-outline-red'
  if (blue.includes(status.toLowerCase())) return 'badge badge-outline-blue'
  if (yellow.includes(status.toLowerCase())) return 'badge badge-outline-yellow'
  return 'badge'
}

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  status?: string
}

function Badge({ className, status, ...props }: BadgeProps) {
  return <div className={cn(getBadgeColor(status), ['whitespace-nowrap', className])} {...props} />
}

export { Badge, getBadgeColor }
