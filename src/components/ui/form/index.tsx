'use client'

import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { SubmitErrorHandler, SubmitHandler, UseFormReturn } from 'react-hook-form'
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Form as FormPrimitive,
} from '@/components/ui/form/form'
import { cn } from '@/lib/utils'
import { format } from 'date-fns'
import { RadioGroupProps } from '@radix-ui/react-radio-group'
import { CheckboxProps } from '@radix-ui/react-checkbox'
import { SelectProps } from '@radix-ui/react-select'

import { Option } from '@/interfaces/shared'

import { Input, InputCurrency, InputNumber, InputPassword, InputProps } from './input'
import { Button } from '../button/button'
import { Icons } from '../icons'
import { Switch } from './switch'
import { Textarea, TextareaProps } from './textarea'
import { RadioGroup, RadioGroupItem } from './radio-group'
import { Checkbox } from './checkbox'
import { Calendar, CalendarProps } from './calendar'
import { Popover, PopoverContent, PopoverTrigger } from '../popover/popover'
import { Select, SelectContent, SelectEmpty, SelectGroup, SelectItem, SelectTrigger, SelectValue } from './select'
import Combobox from './combobox'
import Loader from '../loader'
import { Accept } from 'react-dropzone'
import { TextEditorProps, UploadFieldProps } from '@/interfaces/form'
import TextEditor from './textEditor'
import { Upload } from './upload'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../tooltip'
import { Time, TimeProps } from './time'

interface IForm {
  children: any
  form: UseFormReturn<any>
  disabled?: boolean
  isLoading?: boolean
  isSubmitting?: boolean
  isLoadingImage?: boolean
  onLoadingImage?: any
  type?: 'grid' | 'flex'
}

interface FormProps extends IForm {
  onSave: SubmitHandler<any>
  onError?: SubmitErrorHandler<any>
}

const FormContext = createContext<any>({})

const useForm = () => {
  const context = useContext<IForm>(FormContext)
  if (!context) {
    throw new Error('Form compound components must be rendered within the Form component')
  }
  return context
}

const Form = ({
  id,
  form,
  className,
  children,
  disabled,
  isLoading,
  isSubmitting,
  onSave,
  type = 'flex',
  onError = (err: any) => console.log(err),
}: React.FormHTMLAttributes<HTMLFormElement> & FormProps) => {
  const [isLoadingImage, setIsLoadingImage] = useState(false)
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.stopPropagation()
    form.handleSubmit(onSave, onError)(event)
  }

  const disabledForm = useMemo(() => disabled || isLoading || isSubmitting, [disabled, isLoading, isSubmitting])

  const onLoadingImage = useCallback((loading: boolean) => setIsLoadingImage(loading), [])

  const value = useMemo(
    () => ({
      form,
      children,
      disabled: disabledForm,
      isLoading,
      isSubmitting,
      onLoadingImage,
      isLoadingImage,
      type,
    }),
    [form, children, disabledForm, type, isLoading, isSubmitting, isLoadingImage, onLoadingImage],
  )

  return (
    <FormContext.Provider value={value}>
      <FormPrimitive {...form}>
        <form id={id} className={cn('flex flex-col gap-4 w-full', className)} onSubmit={handleSubmit}>
          {children}
        </form>
      </FormPrimitive>
    </FormContext.Provider>
  )
}

const Label = ({
  children,
  className,
  required,
  tooltip,
}: {
  children: React.ReactNode
  className?: string
  required?: boolean
  tooltip?: string
}) => {
  return (
    <FormLabel className={cn('plabs-body-medium-14 text-greyscale-8 flex items-center gap-2', className)}>
      {tooltip ? (
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <span>
                <Icons.InfoIcon className='size-4 text-greyscale-6' />
              </span>
            </TooltipTrigger>
            <TooltipContent align='start' className='bg-greyscale-10 text-greyscale-2 max-w-[500px]'>
              {tooltip}
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      ) : null}
      {children}
      {required && <span className='text-red-500'>*</span>}
    </FormLabel>
  )
}

const InputField = ({
  name,
  label,
  placeholder,
  type = 'text',
  className,
  disabled: isDisabled,
  required,
  isGrid = true,
  span,
  tooltip,
  ...rest
}: InputProps & { label?: string; name: string; disabled?: boolean; tooltip?: string }) => {
  const { form, disabled, isLoading, type: formType } = useForm()

  const typeGrid = isGrid && formType == 'grid'

  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem className={cn([typeGrid && 'grid grid-cols-3 2xl:grid-cols-4 gap-6', className])}>
          {label && (
            <div className='w-full flex gap-4'>
              <Label
                className={cn('flex-1', typeGrid && 'text-greyscale-6 plabs-title-medium-16')}
                required={required}
                tooltip={tooltip}
              >
                {label}
              </Label>
              {typeGrid && <div>:</div>}
            </div>
          )}
          <div className={cn('flex flex-col gap-2 items-start', typeGrid && (span ?? 'col-span-2 2xl:col-span-3'))}>
            <FormControl>
              {isLoading ? (
                <Loader.Skeleton className='w-full h-10' />
              ) : (
                <Input placeholder={placeholder} {...field} type={type} disabled={disabled || isDisabled} {...rest} />
              )}
            </FormControl>
            <FormMessage />
          </div>
        </FormItem>
      )}
    />
  )
}

const InputPasswordField = ({
  name,
  label,
  placeholder,
  type = 'text',
  className,
  disabled: isDisabled,
  tooltip,
  ...rest
}: InputProps & { label?: string; name: string; disabled?: boolean; tooltip?: string }) => {
  const { form, disabled, isLoading } = useForm()

  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem className={className}>
          {label && <Label tooltip={tooltip}>{label}</Label>}
          <FormControl>
            {isLoading ? (
              <Loader.Skeleton className='w-full h-10' />
            ) : (
              <InputPassword
                placeholder={placeholder}
                {...field}
                type={type}
                disabled={disabled || isDisabled}
                {...rest}
              />
            )}
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  )
}

const InputNumberField = ({
  name,
  label,
  placeholder,
  className,
  disabled: isDisabled,
  isGrid = true,
  span,
  required,
  tooltip,
  ...rest
}: InputProps & { label?: string; name: string; disabled?: boolean; tooltip?: string }) => {
  const { form, disabled, isLoading, type: formType } = useForm()

  const typeGrid = isGrid && formType == 'grid'

  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem className={cn([typeGrid && 'grid grid-cols-3 2xl:grid-cols-4 gap-6', className])}>
          {label && (
            <div className='w-full flex gap-4'>
              <Label className={cn('flex-1', typeGrid && 'text-greyscale-8')} required={required} tooltip={tooltip}>
                {label}
              </Label>
              {typeGrid && <div>:</div>}
            </div>
          )}
          <div className={cn('flex flex-col gap-2 items-start', typeGrid && (span ?? 'col-span-2 2xl:col-span-3'))}>
            <FormControl>
              {isLoading ? (
                <Loader.Skeleton className='w-full h-10' />
              ) : (
                <InputNumber placeholder={placeholder} {...field} disabled={disabled || isDisabled} {...rest} />
              )}
            </FormControl>
            <FormMessage />
          </div>
        </FormItem>
      )}
    />
  )
}

const InputCurrencyField = ({
  name,
  label,
  placeholder,
  className,
  disabled: isDisabled,
  isGrid = true,
  span,
  required,
  currency,
  tooltip,
  ...rest
}: InputProps & { label?: string; name: string; disabled?: boolean; currency: string; tooltip?: string }) => {
  const { form, disabled, isLoading, type: formType } = useForm()

  const typeGrid = isGrid && formType == 'grid'

  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem className={cn([typeGrid && 'grid grid-cols-3 2xl:grid-cols-4 gap-6 pb-1', className])}>
          {label && (
            <div className='w-full flex gap-4'>
              <Label
                className={cn('flex-1', typeGrid && 'text-greyscale-6 plabs-title-medium-16')}
                required={required}
                tooltip={tooltip}
              >
                {label}
              </Label>
              {typeGrid && <div>:</div>}
            </div>
          )}
          <div className={cn('flex flex-col gap-2 items-start', typeGrid && (span ?? 'col-span-2 2xl:col-span-3'))}>
            <FormControl>
              {isLoading ? (
                <Loader.Skeleton className='w-full h-10' />
              ) : (
                <InputCurrency
                  placeholder={placeholder}
                  {...field}
                  currency={currency}
                  disabled={disabled || isDisabled}
                  {...rest}
                />
              )}
            </FormControl>
            <FormMessage />
          </div>
        </FormItem>
      )}
    />
  )
}

const MultipleCurrencyField = ({
  name,
  label,
  placeholder,
  className,
  disabled: isDisabled,
  isGrid = true,
  span,
  required,
  currencies,
  tooltip,
  ...rest
}: InputProps & { label?: string; name: string; disabled?: boolean; currencies: string[]; tooltip?: string }) => {
  const { form, disabled, isLoading, type: formType } = useForm()

  const typeGrid = isGrid && formType == 'grid'

  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field, fieldState }) => (
        <FormItem className={cn([typeGrid && 'grid grid-cols-3 2xl:grid-cols-4 gap-6', className])}>
          {label && (
            <div className='w-full flex gap-4'>
              <Label
                className={cn('flex-1', typeGrid && 'text-greyscale-6 plabs-title-medium-16')}
                required={required}
                tooltip={tooltip}
              >
                {label}
              </Label>
              {typeGrid && <div>:</div>}
            </div>
          )}
          <div className={cn('flex flex-col w-full gap-2', typeGrid && (span ?? 'col-span-2 2xl:col-span-3'))}>
            <div className='flex w-full gap-4'>
              {currencies.map((currency) => {
                const key = currency.toLowerCase()
                return (
                  <div key={key} className='w-full'>
                    <FormControl>
                      {isLoading ? (
                        <Loader.Skeleton className='w-full h-10' />
                      ) : (
                        <InputCurrency
                          placeholder={placeholder}
                          currency={currency}
                          disabled={disabled || isDisabled}
                          value={field.value?.[key] ?? ''}
                          onChange={(e) => {
                            const newValues = { ...field.value }
                            newValues[key] = e.target.value
                            field.onChange(newValues)
                          }}
                          onBlur={field.onBlur}
                          name={`${name}.${key}`}
                          {...rest}
                        />
                      )}
                    </FormControl>
                  </div>
                )
              })}
            </div>
            {fieldState.error && <FormMessage>{fieldState.error.message}</FormMessage>}
          </div>
        </FormItem>
      )}
    />
  )
}

const MultipleNumberField = ({
  name,
  label,
  placeholders,
  className,
  disabled: isDisabled,
  isGrid = true,
  span,
  required,
  inputClassName,
  tooltip,
  ...rest
}: InputProps & {
  label?: string
  name: string
  disabled?: boolean
  placeholders: string[]
  inputClassName?: string
  tooltip?: string
}) => {
  const { form, disabled, isLoading, type: formType } = useForm()

  const typeGrid = isGrid && formType == 'grid'

  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field, fieldState }) => (
        <FormItem className={cn([typeGrid && 'grid grid-cols-3 2xl:grid-cols-4 gap-6', className])}>
          {label && (
            <div className='w-full flex gap-4'>
              <Label
                className={cn('flex-1', typeGrid && 'text-greyscale-6 plabs-title-medium-16')}
                required={required}
                tooltip={tooltip}
              >
                {label}
              </Label>
              {typeGrid && <div>:</div>}
            </div>
          )}
          <div className={cn('flex flex-col w-full gap-2', typeGrid && (span ?? 'col-span-2 2xl:col-span-3'))}>
            <div className='flex w-full gap-4'>
              {placeholders.map((placeholder, index) => {
                const key = `value_${index}`
                return (
                  <div key={key} className='w-full'>
                    <FormControl>
                      {isLoading ? (
                        <Loader.Skeleton className='w-full h-10' />
                      ) : (
                        <InputNumber
                          placeholder={placeholder}
                          disabled={disabled || isDisabled}
                          value={field.value?.[key] ?? ''}
                          onChange={(e) => {
                            const newValues = { ...field.value }
                            newValues[key] = e.target.value
                            field.onChange(newValues)
                          }}
                          onBlur={field.onBlur}
                          name={`${name}.${key}`}
                          className={inputClassName}
                          {...rest}
                        />
                      )}
                    </FormControl>
                  </div>
                )
              })}
            </div>
            {fieldState.error && <FormMessage>{fieldState.error.message}</FormMessage>}
          </div>
        </FormItem>
      )}
    />
  )
}

const SwitchField = ({
  name,
  label,
  className,
  disabled: isDisabled,
  isGrid = true,
  tooltip,
}: {
  label?: string
  name: string
  className?: string
  disabled?: boolean
  isGrid?: boolean
  tooltip?: string
}) => {
  const { form, disabled, isLoading, type: formType } = useForm()

  const typeGrid = isGrid && formType == 'grid'

  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem className={cn([typeGrid && 'grid grid-cols-3 2xl:grid-cols-4 gap-6', className])}>
          {label && (
            <div className='w-full flex gap-4'>
              <Label className={cn('flex-1', typeGrid && 'text-greyscale-6')} tooltip={tooltip}>
                {label}
              </Label>
              {typeGrid && <div>:</div>}
            </div>
          )}
          <FormControl>
            <Switch
              disabled={disabled || isDisabled || isLoading}
              checked={field.value}
              onCheckedChange={field.onChange}
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  )
}

const TextareaField = ({
  name,
  label,
  placeholder,
  className,
  disabled: isDisabled,
  required,
  tooltip,
  ...rest
}: TextareaProps & { label?: string; name: string; disabled?: boolean; tooltip?: string }) => {
  const { form, disabled, isLoading, type: formType } = useForm()

  const typeGrid = formType == 'grid'

  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem className={cn([typeGrid && 'grid grid-cols-3 2xl:grid-cols-4 gap-6', className])}>
          {label && (
            <div className='w-full flex gap-4'>
              <Label
                className={cn('flex-1', typeGrid && 'text-greyscale-6 plabs-title-medium-16')}
                required={required}
                tooltip={tooltip}
              >
                {label}
              </Label>
              {typeGrid && <div>:</div>}
            </div>
          )}
          <div className='flex flex-col gap-2 items-start col-span-2 2xl:col-span-3'>
            <FormControl>
              {isLoading ? (
                <Loader.Skeleton className='w-full h-20' />
              ) : (
                <Textarea placeholder={placeholder} {...field} disabled={disabled || isDisabled} {...rest} />
              )}
            </FormControl>
            <FormMessage />
          </div>
        </FormItem>
      )}
    />
  )
}

const RadioField = ({
  name,
  label,
  placeholder,
  className,
  inputClassName,
  options,
  isOptionsLoading = false,
  disabled: isDisabled,
  required,
  tooltip,
  ...rest
}: RadioGroupProps & {
  label?: string
  name: string
  inputClassName?: string
  options: Option[]
  isOptionsLoading?: boolean
  disabled?: boolean
  placeholder?: string
  tooltip?: string
}) => {
  const { form, disabled, isLoading, type: formType } = useForm()

  const typeGrid = formType == 'grid'

  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem className={cn([typeGrid && 'grid grid-cols-3 2xl:grid-cols-4 gap-6', className])}>
          {label && (
            <div className='w-full flex gap-4'>
              <Label className={cn('flex-1', typeGrid && 'text-greyscale-8')} required={required} tooltip={tooltip}>
                {label}
              </Label>
              {typeGrid && <div>:</div>}
            </div>
          )}
          <div className='flex flex-col gap-2 items-start col-span-2 2xl:col-span-3'>
            <FormControl>
              {isLoading || isOptionsLoading ? (
                <Loader.Skeleton className='w-full h-10' />
              ) : (
                <RadioGroup
                  onValueChange={field.onChange}
                  value={field.value}
                  className={cn('flex items-start gap-4', inputClassName)}
                  disabled={disabled || isOptionsLoading || isDisabled}
                  {...rest}
                >
                  {options.map((option) => (
                    <FormItem key={option.value} className='flex flex-row items-center gap-2'>
                      <FormControl>
                        <RadioGroupItem value={option.value} />
                      </FormControl>
                      <FormLabel className='!plabs-title-regular-14'>{option.label}</FormLabel>
                    </FormItem>
                  ))}
                </RadioGroup>
              )}
            </FormControl>
            <FormMessage />
          </div>
        </FormItem>
      )}
    />
  )
}

const CheckboxField = ({
  name,
  label,
  className,
  inputClassName,
  containerClassName,
  options,
  isOptionsLoading = false,
  disabled: isDisabled,
  tooltip,
}: CheckboxProps & {
  label?: string
  name: string
  containerClassName?: string
  inputClassName?: string
  options: Option[]
  isOptionsLoading?: boolean
  disabled?: boolean
  tooltip?: string
}) => {
  const { form, disabled, isLoading } = useForm()

  return (
    <FormField
      control={form.control}
      name={name}
      render={(_) => (
        <FormItem className={className}>
          {label && <Label tooltip={tooltip}>{label}</Label>}
          <FormItem className={containerClassName}>
            {isLoading || isOptionsLoading ? (
              <Loader.Skeleton className='w-full h-10' />
            ) : (
              options.map((item) => (
                <FormField
                  key={item.value}
                  control={form.control}
                  name={name}
                  render={({ field }) => {
                    const values = field.value ?? []

                    return (
                      <FormItem className={cn('flex flex-row items-center gap-2', inputClassName)}>
                        <FormControl>
                          <Checkbox
                            checked={values?.includes(item.value)}
                            onCheckedChange={(checked) => {
                              return checked
                                ? field.onChange([...values, item.value])
                                : field.onChange(values?.filter((value: any) => value !== item.value))
                            }}
                            disabled={disabled || isOptionsLoading || isDisabled}
                          />
                        </FormControl>
                        <FormLabel className='!plabs-caption-regular-14'>{item.label}</FormLabel>
                      </FormItem>
                    )
                  }}
                />
              ))
            )}
          </FormItem>
          <FormMessage />
        </FormItem>
      )}
    />
  )
}

const CalendarField = ({
  name,
  label,
  placeholder,
  className,
  mode = 'single' as 'single' | 'range',
  disabled: isDisabled,
  disabledDate,
  required,
  tooltip,
  combined = false,
  ...rest
}: CalendarProps & {
  label?: string
  name: string
  placeholder?: string
  mode?: 'single' | 'range'
  disabled?: boolean
  disabledDate?: boolean | any
  required?: boolean
  tooltip?: string
  combined?: boolean
}) => {
  const { form, disabled, isLoading, type: formType } = useForm()

  const typeGrid = formType == 'grid'

  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field, fieldState }) => (
        <FormItem className={cn([typeGrid && 'grid grid-cols-3 2xl:grid-cols-4 gap-6', className])}>
          {label && !combined && (
            <div className='w-full flex gap-4'>
              <Label
                className={cn('flex-1', typeGrid && 'text-greyscale-6 plabs-title-medium-16')}
                required={required}
                tooltip={tooltip}
              >
                {label}
              </Label>
              {typeGrid && <div>:</div>}
            </div>
          )}
          {isLoading ? (
            <Loader.Skeleton className='w-full h-10' />
          ) : (
            <Popover>
              <PopoverTrigger asChild>
                <FormControl>
                  <button
                    className={cn(
                      'form-input flex items-center justify-between h-10 w-full rounded-md border border-greyscale-2 px-3 py-2 text-sm focus-visible:ring-0 disabled:cursor-not-allowed disabled:text-greyscale-7',
                      typeGrid && !combined && 'col-span-2',
                      disabled || isDisabled ? 'bg-greyscale-2' : 'bg-greyscale-0',
                      !field.value && 'text-muted-foreground',
                      fieldState?.error && 'error',
                      className,
                    )}
                    disabled={disabled || isDisabled}
                  >
                    {mode === 'single' ? (
                      field.value ? (
                        format(field.value, 'PPP')
                      ) : (
                        <span>{placeholder}</span>
                      )
                    ) : field.value ? (
                      <span>
                        {field.value?.from ? format(field.value.from, 'PPP') : ''} -{' '}
                        {field.value.to ? format(field.value.to, 'PPP') : ''}
                      </span>
                    ) : (
                      <span>{placeholder}</span>
                    )}
                    <Icons.Calendar className={cn('w-4 h-4')} />
                  </button>
                </FormControl>
              </PopoverTrigger>
              <PopoverContent className='w-auto p-0' align='start'>
                <Calendar
                  mode={mode as any}
                  selected={field.value}
                  onSelect={field.onChange}
                  disabled={disabledDate}
                  {...(rest as any)}
                />
              </PopoverContent>
            </Popover>
          )}
          <FormMessage />
        </FormItem>
      )}
    />
  )
}

const SelectField = ({
  name,
  label,
  placeholder,
  className,
  options,
  isOptionsLoading = false,
  disabled: isDisabled,
  required,
  isGrid = true,
  span,
  tooltip,
  ...rest
}: SelectProps & {
  label?: string
  name: string
  placeholder?: string
  className?: string
  options: Option[]
  isOptionsLoading?: boolean
  disabled?: boolean
  isGrid?: boolean
  span?: string
  tooltip?: string
}) => {
  const { form, disabled, isLoading, type: formType } = useForm()

  const typeGrid = isGrid && formType == 'grid'

  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field, fieldState }) => (
        <FormItem className={cn([typeGrid && 'grid grid-cols-3 2xl:grid-cols-4 gap-6', className])}>
          {label && (
            <div className='w-full flex gap-4'>
              <Label
                className={cn('flex-1', typeGrid && 'text-greyscale-6 plabs-title-medium-16')}
                required={required}
                tooltip={tooltip}
              >
                {label}
              </Label>
              {typeGrid && <div>:</div>}
            </div>
          )}

          <div className={cn('flex flex-col gap-2 items-start col-span-2 lg:col-span-1', span)}>
            <FormControl>
              {isLoading ? (
                <Loader.Skeleton className='w-full h-10' />
              ) : (
                <Select
                  key={field.value}
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  disabled={disabled || isOptionsLoading || isDisabled}
                  {...rest}
                >
                  <FormControl>
                    <SelectTrigger className={fieldState?.error && 'error'}>
                      <SelectValue placeholder={placeholder ?? 'Select an option'} />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectGroup>
                      {options.length === 0 ? (
                        <SelectEmpty>No option is available.</SelectEmpty>
                      ) : (
                        options.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))
                      )}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              )}
            </FormControl>
            <FormMessage />
          </div>
        </FormItem>
      )}
    />
  )
}

const ComboboxField = ({
  name,
  label,
  placeholder,
  searchPlaceholder,
  className,
  options,
  isOptionsLoading = false,
  multiple,
  createable,
  disabled: isDisabled,
  required,
  onSearch,
  tooltip,
}: {
  name: string
  label?: string
  className?: string
  placeholder?: string
  searchPlaceholder?: string
  options: Option[]
  isOptionsLoading?: boolean
  multiple?: boolean
  createable?: boolean
  disabled?: boolean
  required?: boolean
  onSearch?: (search: string) => void
  tooltip?: string
}) => {
  const { form, disabled, isLoading, type: formType } = useForm()

  const typeGrid = formType == 'grid'

  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field, fieldState }) => (
        <FormItem className={cn([typeGrid && 'grid grid-cols-3 2xl:grid-cols-4 gap-6', className])}>
          {label && (
            <div className='w-full flex gap-4'>
              <Label
                className={cn('flex-1', typeGrid && 'text-greyscale-6 plabs-title-medium-16')}
                required={required}
                tooltip={tooltip}
              >
                {label}
              </Label>
              {typeGrid && <div>:</div>}
            </div>
          )}
          <div className='flex flex-col gap-2 items-start col-span-2 2xl:col-span-3'>
            {isLoading ? (
              <Loader.Skeleton className='w-full h-10' />
            ) : (
              <Combobox
                options={options}
                value={field.value}
                onChange={field.onChange}
                placeholder={placeholder ?? 'Select an option'}
                searchPlaceholder={searchPlaceholder}
                error={!!fieldState?.error}
                disabled={disabled || isDisabled}
                multiple={multiple}
                createable={createable}
                isOptionsLoading={isOptionsLoading}
                onSearch={onSearch}
              />
            )}
            <FormMessage />
          </div>
        </FormItem>
      )}
    />
  )
}

const TextEditorField = ({
  label,
  required,
  className,
  name,
  disabled: isDisabled,
  span,
  tooltip,
  ...rest
}: TextEditorProps & { label?: string; name: string; disabled?: boolean; span?: string; tooltip?: string }) => {
  const { form, disabled, isLoading, type: formType } = useForm()
  const typeGrid = formType == 'grid'

  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field, fieldState }) => (
        <FormItem className={cn([typeGrid && 'grid grid-cols-3 2xl:grid-cols-4 gap-6', className])}>
          {label && (
            <div className='w-full flex gap-4'>
              <Label
                className={cn('flex-1', typeGrid && 'text-greyscale-6 plabs-title-medium-16')}
                required={required}
                tooltip={tooltip}
              >
                {label}
              </Label>
              {typeGrid && <div>:</div>}
            </div>
          )}
          <div className={cn('flex flex-col gap-2 items-start col-span-2 2xl:col-span-3')}>
            <FormControl>
              {isLoading ? (
                <Loader.Skeleton className='w-full h-[136px]' />
              ) : (
                <TextEditor
                  className={cn('', [!!fieldState?.error && 'border-brand'])}
                  value={field.value}
                  onChange={field.onChange}
                  disabled={disabled || isDisabled}
                  {...rest}
                />
              )}
            </FormControl>
          </div>
          <FormMessage />
        </FormItem>
      )}
    />
  )
}

const UploadField = ({
  label,
  required,
  className,
  status,
  message,
  name,
  uploadClassName,
  span,
  tooltip,
  ...rest
}: UploadFieldProps & { accept?: Accept; span?: string; tooltip?: string }) => {
  const { form, disabled, isLoading, type: formType, onLoadingImage } = useForm()
  const typeGrid = formType == 'grid'

  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field, fieldState }) => (
        <FormItem className={cn([typeGrid && 'grid grid-cols-3 2xl:grid-cols-4 gap-6', className])}>
          {label && (
            <div className='w-full flex gap-4'>
              <Label className={cn('flex-1', typeGrid && 'text-greyscale-6')} required={required} tooltip={tooltip}>
                {label}
              </Label>
              {typeGrid && <div>:</div>}
            </div>
          )}

          <div className={cn(span ?? 'col-span-2 lg:col-span-1')}>
            <FormControl>
              {isLoading ? (
                <Loader.Skeleton className='w-full h-[136px]' />
              ) : (
                <Upload
                  className={cn('max-h-[136px]', [uploadClassName, !!fieldState?.error && 'error'])}
                  values={field.value}
                  onChange={field.onChange}
                  disabled={disabled}
                  onLoadingChange={onLoadingImage}
                  {...rest}
                />
              )}
            </FormControl>
          </div>
        </FormItem>
      )}
    />
  )
}

const TimeField = ({
  name,
  label,
  placeholder,
  className,
  disabled: isDisabled,
  isGrid = true,
  span,
  required,
  tooltip,
  combined = false,
  ...rest
}: TimeProps & { label?: string; name: string; disabled?: boolean; tooltip?: string; combined?: boolean }) => {
  const { form, disabled, isLoading, type: formType } = useForm()

  const typeGrid = isGrid && formType == 'grid'

  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem className={cn([typeGrid && 'grid grid-cols-3 2xl:grid-cols-4 gap-6', className])}>
          {label && !combined && (
            <div className='w-full flex gap-4'>
              <Label
                className={cn('flex-1', typeGrid && 'text-greyscale-6 plabs-title-medium-16')}
                required={required}
                tooltip={tooltip}
              >
                {label}
              </Label>
              {typeGrid && <div>:</div>}
            </div>
          )}
          <div className={cn('flex flex-col gap-2 items-start', typeGrid && (span ?? 'col-span-2'))}>
            <FormControl>
              {isLoading ? (
                <Loader.Skeleton className='w-full h-10' />
              ) : (
                <Time
                  placeholder={placeholder}
                  {...field}
                  disabled={disabled || isDisabled}
                  className={cn(disabled || isDisabled ? 'bg-greyscale-2' : '')}
                  {...rest}
                />
              )}
            </FormControl>
            <FormMessage />
          </div>
        </FormItem>
      )}
    />
  )
}

const DateTimeField = ({
  dateName,
  timeName,
  label,
  datePlaceholder = 'Select Date',
  timePlaceholder = 'Select Time',
  className,
  disabled: isDisabled,
  required,
  tooltip,
  ...rest
}: {
  dateName: string
  timeName: string
  label?: string
  datePlaceholder?: string
  timePlaceholder?: string
  className?: string
  disabled?: boolean
  required?: boolean
  tooltip?: string
}) => {
  const { form, disabled, isLoading, type: formType } = useForm()

  const typeGrid = formType == 'grid'

  return (
    <FormItem className={cn([typeGrid && 'grid grid-cols-3 2xl:grid-cols-4 gap-6', className])}>
      {label && (
        <div className='w-full flex gap-4'>
          <Label
            className={cn('flex-1', typeGrid && 'text-greyscale-6 plabs-title-medium-16')}
            required={required}
            tooltip={tooltip}
          >
            {label}
          </Label>
          {typeGrid && <div>:</div>}
        </div>
      )}
      <div className={cn('col-span-2 flex gap-2')}>
        <FormField
          control={form.control}
          name={dateName}
          render={({ field, fieldState }) => (
            <div className='flex-1'>
              {isLoading ? (
                <Loader.Skeleton className='w-full h-10' />
              ) : (
                <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <button
                        className={cn(
                          'form-input flex items-center justify-between h-10 w-full rounded-md border border-greyscale-2 px-3 py-2 text-sm focus-visible:ring-0 disabled:cursor-not-allowed disabled:text-greyscale-7',
                          disabled || isDisabled ? 'bg-greyscale-2' : 'bg-greyscale-0',
                          !field.value && 'text-muted-foreground',
                          fieldState?.error && 'error',
                        )}
                        disabled={disabled || isDisabled}
                      >
                        {field.value ? format(field.value, 'PPP') : <span>{datePlaceholder}</span>}
                        <Icons.Calendar className={cn('w-4 h-4')} />
                      </button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className='w-auto p-0' align='start'>
                    <Calendar mode='single' selected={field.value} onSelect={field.onChange} {...(rest as any)} />
                  </PopoverContent>
                </Popover>
              )}
            </div>
          )}
        />
        <FormField
          control={form.control}
          name={timeName}
          render={({ field }) => (
            <div className='flex-1'>
              {isLoading ? (
                <Loader.Skeleton className='w-full h-10' />
              ) : (
                <Time
                  placeholder={timePlaceholder}
                  {...field}
                  disabled={disabled || isDisabled}
                  className={cn(disabled || isDisabled ? 'bg-greyscale-2' : '')}
                />
              )}
            </div>
          )}
        />
      </div>
      <FormMessage />
    </FormItem>
  )
}

const FormButton = ({
  className,
  children,
  disabled: isDisabled,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { disabled?: boolean; icon?: string | React.ReactNode }) => {
  const { disabled, isLoading, isSubmitting, isLoadingImage } = useForm()

  return (
    <Button
      disabled={isLoading || disabled || isDisabled || isSubmitting || isLoadingImage}
      isLoading={isSubmitting}
      className={className}
      {...rest}
    >
      {children}
    </Button>
  )
}

export const FormHeader = ({ children }: { children: any }) => (
  <div
    className='w-full p-3 plabs-title-bold-16 text-greyscale-0 rounded-sm'
    style={{
      background: 'linear-gradient(90deg, #49696C 0%, #314648 100%)',
    }}
  >
    {children}
  </div>
)

Form.Label = Label
Form.Input = InputField
Form.Password = InputPasswordField
Form.Number = InputNumberField
Form.Currency = InputCurrencyField
Form.MultipleCurrency = MultipleCurrencyField
Form.MultipleNumber = MultipleNumberField
Form.Switch = SwitchField
Form.Textarea = TextareaField
Form.Radio = RadioField
Form.Checkbox = CheckboxField
Form.Calendar = CalendarField
Form.Time = TimeField
Form.DateTime = DateTimeField
Form.Select = SelectField
Form.Combobox = ComboboxField
Form.TextEditor = TextEditorField
Form.Upload = UploadField
Form.Button = FormButton
Form.Header = FormHeader

export { Label }
export default Form
