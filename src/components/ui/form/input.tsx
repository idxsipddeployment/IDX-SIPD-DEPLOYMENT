import * as React from 'react'

import { cn } from '@/lib/utils'
import { Icons } from '../icons'

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  span?: string
  isGrid?: boolean
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, 'aria-invalid': ariaInvalid, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          'form-input flex h-10 w-full rounded-md border border-greyscale-2 bg-greyscale-0 px-3 py-2 text-sm focus-visible:ring-0 disabled:cursor-not-allowed disabled:text-greyscale-7',
          (type === 'date' || type === 'time') && 'appearance-none',
          [ariaInvalid && 'error', className],
        )}
        ref={ref}
        {...props}
      />
    )
  },
)
Input.displayName = 'Input'

const InputPassword = React.forwardRef<HTMLInputElement, InputProps>(({ className, type, ...props }, ref) => {
  const [showPassword, setShowPassword] = React.useState(false)

  return (
    <div className='relative'>
      <Input {...props} ref={ref} className={cn('pr-8', className)} type={showPassword ? 'text' : 'password'} />
      <span className='absolute top-3 right-3 cursor-auto select-none text-greyscale-6'>
        {showPassword ? (
          <Icons.EyeIcon onClick={() => setShowPassword(false)} className='w-4 h-4' />
        ) : (
          <Icons.EyeOffIcon onClick={() => setShowPassword(true)} className='w-4 h-4' />
        )}
      </span>
    </div>
  )
})

InputPassword.displayName = 'InputPassword'

const InputSearch = React.forwardRef<HTMLInputElement, InputProps>(({ className, type, ...props }, ref) => {
  return (
    <div className='relative w-full max-w-sm'>
      <span className='absolute top-[13px] left-3 cursor-auto select-none text-greyscale-6'>
        <Icons.Search className='w-4 h-4' />
      </span>
      <Input {...props} ref={ref} className={cn('pl-9', className)} />
    </div>
  )
})

InputSearch.displayName = 'InputSearch'

const InputCurrency = React.forwardRef<HTMLInputElement, InputProps & { currency: string }>(
  ({ className, currency, onChange, ...props }, ref) => {
    const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const { value } = e.target
      const unformattedValue = value.replace(/\D/g, '')
      if (onChange) {
        const newEvent = {
          ...e,
          target: {
            ...e.target,
            value: unformattedValue,
          },
        }
        onChange(newEvent)
      }
    }

    const value = props.value
    let formattedValue = ''
    if (value !== undefined && value !== null && value !== '') {
      const num = Number(String(value).replace(/\D/g, ''))
      if (!isNaN(num)) {
        formattedValue = new Intl.NumberFormat('de-DE').format(num)
      }
    }

    return (
      <div className='relative flex h-10 w-full items-center'>
        <span className='absolute left-3 plabs-title-medium-14 text-greyscale-8'>{currency}</span>
        <Input
          {...props}
          value={formattedValue}
          onChange={handleOnChange}
          ref={ref}
          className={cn('text-right', currency ? 'pl-12' : 'pl-3', className)}
        />
      </div>
    )
  },
)

InputCurrency.displayName = 'InputCurrency'

const InputNumber = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, min = -Infinity, max = Infinity, ...props }, ref) => {
    const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value
      // Allow digits, commas, periods, and a minus sign only if min is provided and is negative
      const numericValue = newValue.replace(min !== -Infinity ? /[^0-9.,-]/g : /[^0-9.,]/g, '')

      // Parse the numeric value and enforce min and max limits
      const numericValueAsNumber = parseFloat(numericValue.replace(/,/g, ''))

      if (!isNaN(numericValueAsNumber)) {
        if (numericValueAsNumber > +max) {
          e.target.value = max.toString()
        } else if (numericValueAsNumber < +min) {
          e.target.value = min.toString()
        } else {
          e.target.value = numericValue
        }
      } else {
        e.target.value = ''
      }

      if (props.onChange) props.onChange(e)
    }

    return (
      <Input
        {...props}
        ref={ref}
        onChange={onChange}
        className={className}
        type='number'
        onWheel={(e: any) => {
          e.target.blur()
          e.stopPropagation()
          setTimeout(() => {
            e.target.focus()
          }, 0)
        }}
      />
    )
  },
)

InputNumber.displayName = 'InputNumber'

export { Input, InputPassword, InputNumber, InputSearch, InputCurrency }
