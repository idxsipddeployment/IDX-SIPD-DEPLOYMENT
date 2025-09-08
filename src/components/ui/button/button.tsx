import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import Link from 'next/link'

import { cn } from '@/lib/utils'
import { Icons } from '../icons'

export type IconType = 'trash' | 'plus' | 'filter' | 'edit' | 'upload' | 'gear' | 'download' | 'funnel'

export const getIcon = (icon: IconType, iconStyle?: string) => {
  const baseStyle = cn('w-4 h-4', iconStyle)
  switch (icon) {
    case 'trash':
      return <Icons.Trash className={baseStyle} />
    case 'plus':
      return <Icons.Plus className={baseStyle} />
    case 'filter':
      return <Icons.Filter className={baseStyle} />
    case 'edit':
      return <Icons.Edit2 className={baseStyle} />
    case 'upload':
      return <Icons.Upload className={baseStyle} />
    case 'download':
      return <Icons.Download className={baseStyle} />
    case 'gear':
      return <Icons.Setting className={baseStyle} />
    case 'funnel':
      return <Icons.Funnel className={baseStyle} />
    default:
      return null
  }
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean
  icon?: IconType | React.ReactNode
  iconStyle?: string
  iconPosition?: 'left' | 'right'
  href?: string
  isLoading?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, asChild = false, icon, iconStyle, iconPosition = 'left', children, href, isLoading, ...props },
    ref,
  ) => {
    const Comp = asChild ? Slot : 'button'

    // Render icon: when loading, show spinner only on the left side.
    const renderButtonIcon = (position: 'left' | 'right') => {
      if (isLoading) {
        return position === 'left' ? <Icons.Loading className={cn('w-4 h-4 animate-spin', iconStyle)} /> : null
      }
      if (icon && iconPosition === position) {
        return typeof icon === 'string' ? getIcon(icon as IconType, iconStyle) : icon
      }
      return null
    }

    const content = (
      <>
        {renderButtonIcon('left')}
        {children && <span className='leading-[24px]'>{children}</span>}
        {renderButtonIcon('right')}
      </>
    )

    const buttonClasses = cn(
      'btn flex items-center gap-2',
      className ?? 'btn-brand',
      icon ? 'justify-between' : 'justify-center',
    )

    if (href) {
      return (
        <Link className={buttonClasses} href={href}>
          {content}
        </Link>
      )
    }

    return (
      <Comp className={buttonClasses} ref={ref} {...props}>
        {content}
      </Comp>
    )
  },
)
Button.displayName = 'Button'

export { Button }
