import { InputProps } from '@/components/ui/form/input'

export interface UploadProps {
  className?: string
  placeholder?: any
  maxFiles?: number
  maxSize?: number
  disabled?: boolean
  children?: any
  values?: any
  onChange?: (values: any) => void
  keyPairs?: {
    name?: string
    url?: string
  }
  status?: 'error' | 'warning' | 'success'
  message?: string
  isServerUpload?: boolean
  view?: 'default' | 'profile' | 'image'
  cancelCallback?: () => void
  multiple?: boolean
}

export interface UploadFieldProps extends UploadProps {
  label?: string
  required?: boolean
  defaultValue?: string
  className?: string
  name: string
  control?: any
  onChange?: (values: any) => void
  uploadClassName?: string
}

export interface TextEditorProps extends InputProps {
  name?: string
  value?: any
  width?: number | string
  height?: number | string
  onChange?: (value: any) => void
}
export interface FormProps<TInitial, TSave> {
  initialValues?: TInitial
  isEdit?: boolean
  isSubmitting?: boolean
  isLoading?: boolean
  onCancel?: () => void
  onSave: (data: TSave) => void
}
