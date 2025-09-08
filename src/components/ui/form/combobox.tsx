import { cn } from '@/lib/utils'
import { Popover, PopoverContent, PopoverTrigger } from '../popover/popover'
import { Option } from '@/interfaces/shared'
import { Icons } from '../icons'
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandList, CommandOptions } from '../command/command'
import { useEffect, useState } from 'react'

const Combobox = ({
  value,
  error = false,
  multiple = false,
  createable = false,
  options,
  isOptionsLoading = false,
  placeholder,
  searchPlaceholder,
  className,
  disabled,
  onChange,
  onSearch, // callback for server-side search; not expected to return a promise
}: {
  value?: any
  error?: boolean
  multiple?: boolean
  createable?: boolean
  disabled?: boolean
  options: Option[]
  isOptionsLoading?: boolean
  placeholder?: string
  searchPlaceholder?: string
  className?: string
  onChange: (value: any) => void
  onSearch?: (search: string) => void
}) => {
  const [search, setSearch] = useState('')
  const [localOptions, setLocalOptions] = useState<Option[]>([])

  // Always update localOptions when the options prop changes.
  useEffect(() => {
    setLocalOptions(options)
  }, [options])

  // Debounce the search input and call onSearch if provided.
  useEffect(() => {
    if (onSearch) {
      const timer = setTimeout(() => {
        onSearch(search)
      }, 500)
      return () => clearTimeout(timer)
    }
  }, [search, onSearch])

  const availableOption = localOptions.some((option) => option.label.toLowerCase().includes(search.toLowerCase()))

  const handleCreateOption = () => {
    let newValues = value ? [...value] : []
    const newOption = { value: search, label: search }
    setLocalOptions((prevOptions) => [...prevOptions, newOption])
    onChange([...newValues, search])
    setSearch('')
  }

  return (
    <>
      <Popover>
        <PopoverTrigger asChild>
          <button
            role='combobox'
            className={cn(
              'form-input flex items-center justify-between h-10 w-full rounded-md border border-greyscale-2 bg-greyscale-0 px-3 py-2 text-sm focus-visible:ring-0 disabled:cursor-not-allowed disabled:text-greyscale-7',
              !value && 'text-muted-foreground',
              error && 'error',
              className,
            )}
            disabled={disabled || isOptionsLoading}
          >
            {multiple
              ? value?.length
                ? `${value.length} selected`
                : placeholder
              : value
              ? localOptions?.find((option) => option?.value === value)?.label
              : placeholder}
            <Icons.ChevronDown className={cn('w-4 h-4')} />
          </button>
        </PopoverTrigger>
        <PopoverContent
          className='w-[--radix-popover-trigger-width] p-0'
          align='start'
          onInteractOutside={() => setSearch('')}
        >
          <Command>
            <CommandInput
              placeholder={searchPlaceholder ?? 'Search...'}
              onChangeCapture={(e: any) => setSearch(e.target.value)}
            />
            <CommandList>
              {createable && multiple && !availableOption ? (
                <div
                  className={cn(
                    "relative flex cursor-pointer hover:bg-[#f5f5f5] items-center rounded-sm px-2 py-2 text-sm outline-none data-[disabled=true]:pointer-events-none data-[selected='true']:bg-accent data-[selected=true]:text-accent-foreground data-[disabled=true]:opacity-50",
                    className,
                  )}
                  onClick={handleCreateOption}
                >{`Create "${search}"`}</div>
              ) : (
                <CommandEmpty>No options found.</CommandEmpty>
              )}
              <CommandGroup>
                <CommandOptions options={localOptions} value={value} onChange={onChange} multiple={multiple} />
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
      {multiple && value?.length > 0 && (
        <div className='flex gap-2 flex-wrap'>
          {Array.isArray(value) &&
            value.map((val: string) => (
              <div
                key={val}
                className='flex items-center justify-between gap-2 plabs-caption-regular-10 text-greyscale-8 p-2 border border-greyscale-4 bg-greyscale-0 rounded-sm'
              >
                <span>{localOptions.find((option) => option.value === val)?.label}</span>
                {!disabled && (
                  <button
                    type='button'
                    onClick={() => {
                      const newValue = value.filter((item: string) => item !== val)
                      onChange(newValue)
                    }}
                    disabled={disabled}
                  >
                    <Icons.X className='h-3 w-3' />
                  </button>
                )}
              </div>
            ))}
        </div>
      )}
    </>
  )
}

export default Combobox
