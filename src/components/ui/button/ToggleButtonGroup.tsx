import React from 'react'
import { cn } from '@/lib/utils'

interface ToggleOption {
  value: string
  label: string
}

interface ToggleButtonGroupProps {
  options: ToggleOption[]
  value: string
  onChange: (value: string) => void
  className?: string
  buttonClassName?: string
}

const ToggleButtonGroup = ({ options, value, onChange, className, buttonClassName }: ToggleButtonGroupProps) => {
  return (
    <div className={cn('flex bg-gray-100 rounded-lg p-1', className)}>
      {options.map((option) => (
        <button
          key={option.value}
          onClick={() => onChange(option.value)}
          className={cn(
            'px-4 py-2 rounded-md text-sm font-medium transition-colors',
            value === option.value ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700',
            buttonClassName,
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}

export default ToggleButtonGroup
