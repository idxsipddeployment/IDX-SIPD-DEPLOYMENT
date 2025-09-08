import Image from 'next/image'
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { AxiosRequestConfig } from 'axios'
import { Accept, useDropzone, FileRejection } from 'react-dropzone'

import apiClient from '@/query/apiClient'
import { cn } from '@/lib/utils'
import { fileExtensionReader, getNameFromUrl, numberToBytes } from '@/lib/file'
import { UploadProps } from '@/interfaces/form'

import { FormMessage } from './form'
import { Icons } from '../icons'
import DownloadLink from '../common/downloadLink'
import ProfileImage from '../profileImage'

/** Types for file values. */
export type FileValue = {
  name: string
  /** The backend file URL is now stored as "path". */
  path: string
  progress?: number
  type?: string
  size?: number
  /** Loading state while the file is uploading */
  loading?: boolean
  /** New: file extension (e.g., "png") */
  extension?: string
  /** New: file mime type (e.g., "image/png") */
  mime_type?: string
}

/** Union type for file objects. */
export type TFile = File | FileValue

/**
 * Context props that are provided to all child components.
 */
interface UploadContextProps {
  files?: TFile[]
  placeholder?: string
  maxFiles: number
  maxSize: number
  disabled?: boolean
  view?: 'default' | 'profile' | 'image'
  fileRejections: FileRejection[]
  onCancel: (index: number) => void
  cancelCallback?: () => void
}

/** Create the Upload context. */
const UploadContext = createContext<UploadContextProps | undefined>(undefined)

const useUpload = (): UploadContextProps => {
  const context = useContext(UploadContext)
  if (!context) {
    throw new Error('Upload compound components must be rendered within the Upload component')
  }
  return context
}

/** Helper Functions */

/**
 * Normalizes and processes the input values so that they can be rendered.
 */
function parseValues({ input, keyPairs }: { input: any; keyPairs?: any }): TFile[] | TFile | undefined {
  if (!input) return

  // Return early if input is a File or an array of Files.
  if (input instanceof File) return input
  if (Array.isArray(input) && input.every((item) => item instanceof File)) return input

  const normalizeValue = (value: any): any[] => {
    if (Array.isArray(value)) {
      return value.flat().map((item) => (typeof item === 'string' ? { path: item } : item))
    }
    if (typeof value === 'string') return [{ path: value }]
    if (typeof value === 'object' && value !== null) return [value]
    return []
  }

  const processValue = (value: any) => {
    const path = value[keyPairs?.url] || value.path || ''
    const name = value[keyPairs?.name] || value.name || getNameFromUrl(path)
    return { name, path, ...value }
  }

  return normalizeValue(input).map(processValue)
}

/**
 * Upload a file to the server.
 * Builds a FormData with:
 * - name: file.name
 * - description: '' (empty string)
 * - size: file.size
 * - extension: file extension
 * - mime_type: file.type
 * - file: actual file
 *
 * Returns an object containing the file path (with the base URL prepended), extension, and mime_type.
 */
async function onUpload({
  file,
  config,
}: {
  file: File
  config?: AxiosRequestConfig<any>
}): Promise<{ path: string; extension: string; mime_type: string }> {
  const formData = new FormData()
  formData.append('name', file.name)
  formData.append('description', '')
  formData.append('size', String(file.size))
  const extension = file.name.split('.').pop() || ''
  formData.append('extension', extension)
  formData.append('mime_type', file.type)
  formData.append('file', file)

  const apiConfig: AxiosRequestConfig<any> = {
    headers: { 'Content-Type': 'multipart/form-data' },
    ...config,
  }

  const response = await apiClient.post(`${process.env.NEXT_PUBLIC_API_URL}/storage/file`, formData, apiConfig)
  // Extract the file path from the API response.
  const backendPath = response?.data?.data?.file?.path
  // Prepend the base URL.
  const fullPath = `${process.env.NEXT_PUBLIC_API_URL}/storage/file/open/${backendPath}`
  return { path: fullPath, extension, mime_type: file.type }
}

/** Main Upload Component */
export const Upload = ({
  className,
  maxFiles = 1,
  maxSize = 5 * 1024 * 1024,
  disabled,
  accept,
  placeholder,
  children,
  onChange,
  keyPairs,
  values,
  status,
  message,
  isServerUpload = false,
  view = 'default',
  cancelCallback,
  onLoadingChange, // new optional callback prop
  multiple = false,
}: UploadProps & {
  accept?: Accept
  isServerUpload?: boolean
  onLoadingChange?: (loading: boolean) => void
}) => {
  const [files, setFiles] = useState<TFile[] | TFile | undefined>(undefined)
  const [fileRejections, setFileRejections] = useState<FileRejection[]>([])

  /** Update parent via callback whenever the loading state changes */
  useEffect(() => {
    if (onLoadingChange) {
      const loading = Array.isArray(files)
        ? files.some((file) => !(file instanceof File) && file.loading)
        : files && !(files instanceof File) && files.loading
      onLoadingChange(!!loading)
    }
  }, [files, onLoadingChange])

  /** Server-side drop handler */
  const handleDropServer = async (acceptedFiles: File[]) => {
    // Get any existing files from state (if multiple uploads allowed)
    const existingFiles = files ? (Array.isArray(files) ? files : [files]) : []
    // Map the accepted files to new FileValue objects (with loading state)
    const newFilesInitial = acceptedFiles.map(
      (file) =>
        ({
          name: file.name,
          path: '', // Path will be generated after upload.
          progress: 0,
          type: file.type,
          size: file.size,
          loading: true,
        } as FileValue),
    )
    // For multiple uploads, append new files; for single upload, override.
    setFiles(maxFiles === 1 ? newFilesInitial : [...existingFiles, ...newFilesInitial])
    // Compute the index offset for the new files.
    const offset = maxFiles === 1 ? 0 : existingFiles.length

    // Upload each new file and update its state.
    const uploadedFiles = await Promise.all(
      acceptedFiles.map(async (file, index) => {
        const result = await onUpload({
          file,
          config: {
            onUploadProgress: (progressEvent: any) => {
              const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total)
              // Update the progress for the file at the correct index.
              setFiles((prev) => {
                const arr = prev ? (Array.isArray(prev) ? prev : [prev]) : []
                if (arr[offset + index]) {
                  arr[offset + index] = {
                    ...(arr[offset + index] as FileValue),
                    progress: percentCompleted,
                  }
                }
                return arr
              })
            },
          },
        })
        return {
          name: file.name,
          path: result.path,
          extension: result.extension,
          mime_type: result.mime_type,
          type: file.type,
          progress: 100,
          size: file.size,
          loading: false,
        } as FileValue
      }),
    )

    // Replace the new files in state with the uploaded files.
    setFiles((prev) => {
      const arr = prev ? (Array.isArray(prev) ? prev : [prev]) : []
      return maxFiles === 1 ? uploadedFiles : [...arr.slice(0, offset), ...uploadedFiles]
    })
    // Trigger onChange with the updated files.
    setFiles((prev) => {
      const arr = prev ? (Array.isArray(prev) ? prev : [prev]) : []
      onChange && onChange(maxFiles === 1 ? arr[0] : arr)
      return arr
    })
  }

  /** Client-side drop handler */
  const handleDropClient = (acceptedFiles: File[]) => {
    setFiles((prev) =>
      maxFiles === 1 ? acceptedFiles : [...(prev ? (Array.isArray(prev) ? prev : [prev]) : []), ...acceptedFiles],
    )
    onChange &&
      onChange(
        maxFiles === 1
          ? acceptedFiles[0]
          : files
          ? [...(Array.isArray(files) ? files : [files]), ...acceptedFiles]
          : acceptedFiles,
      )
  }

  // Set up react-dropzone.
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: isServerUpload ? handleDropServer : handleDropClient,
    disabled: disabled || (maxFiles === 1 && files && (Array.isArray(files) ? files.length > 0 : true)),
    onDropRejected: (rejections) => setFileRejections(rejections),
    onFileDialogOpen: () => setFileRejections([]),
    onDragEnter: () => setFileRejections([]),
    maxFiles: maxFiles,
    maxSize,
    accept,
    multiple,
  })

  /** Cancel a file by index */
  const onCancel = useCallback(
    (index: number) => {
      setFileRejections([])
      if (files && Array.isArray(files)) {
        const updatedFiles = files.filter((_, i) => i !== index)
        setFiles(maxFiles === 1 ? undefined : updatedFiles)
        onChange && onChange(maxFiles === 1 ? undefined : updatedFiles)
      } else {
        setFiles(undefined)
        onChange && onChange(null)
      }
    },
    [files, maxFiles, onChange],
  )

  // Memoize context values.
  const contextValues: UploadContextProps = useMemo(
    () => ({
      files: Array.isArray(files) ? files : files ? [files] : undefined,
      placeholder,
      maxFiles,
      maxSize,
      disabled,
      fileRejections,
      view,
      onCancel,
      cancelCallback,
    }),
    [files, placeholder, maxFiles, maxSize, fileRejections, disabled, view, onCancel, cancelCallback],
  )

  // Parse default values when component mounts or values change.
  useEffect(() => {
    const defaultValues = parseValues({ input: values, keyPairs })
    setFiles(defaultValues)
  }, [values, keyPairs])

  return (
    <UploadContext.Provider value={contextValues}>
      <div className='w-full flex flex-col gap-2'>
        {maxFiles === 1 && files && (files instanceof File || (Array.isArray(files) && files.length > 0)) ? (
          <SingleItem />
        ) : (
          <div
            {...getRootProps({
              className: cn(
                'h-full flex items-center justify-center min-h-[136px] px-6 py-4 bg-white border border-dashed rounded-md ease-in-out transition-colors duration-150 form-input',
                isDragActive && 'border-main shadow-borderGlow',
                disabled
                  ? 'cursor-not-allowed border-greyscale-6 bg-[#F9FAFB]'
                  : 'cursor-pointer hover:border-main hover:shadow-borderGlow',
                fileRejections?.length > 0 && 'error',
                status,
                className,
              ),
            })}
          >
            <input {...getInputProps()} />
            <UploadContent />
          </div>
        )}
        <UploadItems />
        <FormMessage>{message}</FormMessage>
        {children}
      </div>
    </UploadContext.Provider>
  )
}

/** Sub-components */

/** Props for individual upload items. */
interface UploadItemProps {
  filename: string
  href?: string
  type?: string
  status: string
  progress?: number
  size?: string | number
  onCancel?: () => void
  disabled?: boolean
  file?: TFile
  cancelCallback?: () => void
  view?: 'default' | 'profile' | 'image'
}

/**
 * UploadItem: Displays a file with progress and a cancel button.
 * If the file is still uploading (loading), a spinner and "Uploading..." message is shown.
 */
const UploadItem = ({
  file,
  filename,
  href,
  view,
  status,
  progress = 0,
  size,
  onCancel,
  disabled = false,
  cancelCallback,
}: UploadItemProps) => {
  const filePath = useFileUrl(file) ?? href
  // Show loading UI if file is still uploading.
  if (file && !(file instanceof File) && file.loading) {
    return (
      <div className='relative w-full min-h-[100px] h-full flex items-center justify-center border rounded-lg'>
        <Icons.Loading className='w-8 h-8 animate-spin text-main' />
        <span className='absolute bottom-1 text-sm'>Uploading...</span>
      </div>
    )
  }

  if (view === 'image') {
    return (
      <div className='relative w-full h-full min-h-[144px] max-h-[144px] overflow-hidden border rounded-lg'>
        <img
          src={filePath?.trim() ?? ''}
          alt='image'
          width={0}
          height={0}
          sizes='100vw'
          className='w-full h-full object-cover'
        />
        {!disabled && (
          <div className='absolute bottom-1 right-2 z-20'>
            <button
              type='button'
              onClick={() => {
                onCancel && onCancel()
                cancelCallback && cancelCallback()
              }}
              disabled={disabled || status === 'uploading'}
              className='cursor-pointer border border-greyscale-4 bg-greyscale-0 w-6 h-6 flex items-center justify-center rounded-sm'
            >
              <Icons.Edit className='w-3 h-3 text-greyscale-8' />
            </button>
          </div>
        )}
      </div>
    )
  }
  return (
    <div className='flex items-start border border-greyscale-4 rounded-xl w-full p-4 gap-3'>
      <Icons.File className='w-4 h-4' />
      <div className='flex flex-col items-center justify-center gap-1 flex-1'>
        <div className='flex w-full flex-col items-start gap-1 relative pr-6'>
          <DownloadLink href={filePath ?? '#'} name={filename ?? 'Unknown File'} />
          {size && <div className='plabs-caption-regular-14 text-greyscale-6'>{size}</div>}
          <button
            type='button'
            onClick={() => {
              onCancel && onCancel()
              cancelCallback && cancelCallback()
            }}
            disabled={disabled || status === 'uploading'}
            className='w-5 h-5 absolute right-0'
          >
            <Icons.Trash className='w-4 h-4 text-brand' />
          </button>
        </div>
      </div>
    </div>
  )
}

/**
 * SingleItem: Renders a single file (image or generic file) for single file uploads.
 * If the file is still uploading, a loading indicator is shown.
 */
const SingleItem = () => {
  const { files, disabled, onCancel, cancelCallback, view, maxFiles } = useUpload()
  const file = Array.isArray(files) ? files[0] : files
  const filePath = useFileUrl(file)

  // If file is still uploading, show loading indicator.
  if (file && !(file instanceof File) && file.loading) {
    return (
      <div className='relative w-full h-[144px] flex items-center justify-center border rounded-lg'>
        <Icons.Loading className='w-8 h-8 animate-spin text-main' />
        <span className='absolute bottom-1 text-sm'>Uploading...</span>
      </div>
    )
  }

  if (files && (files instanceof File || (Array.isArray(files) && files.length > 0)) && maxFiles === 1) {
    const isImage = file?.type?.includes('image')
    const fileType = isImage ? 'image' : fileExtensionReader(file?.name ?? '')
    const size = file && 'size' in file && file.size ? numberToBytes(file.size) : ''
    const status =
      file instanceof File || (file && 'progress' in file && file.progress === 100) ? 'finished' : 'uploading'
    const progress = file instanceof File ? 100 : file && 'progress' in file ? file.progress : 0

    if (view === 'profile') {
      return (
        <div className='relative w-min'>
          <ProfileImage src={filePath} />
          {!disabled && (
            <div className='absolute bottom-1 right-2 z-20'>
              <button
                type='button'
                onClick={() => {
                  onCancel && onCancel(0)
                  cancelCallback && cancelCallback()
                }}
                disabled={disabled}
                className='cursor-pointer border border-greyscale-4 bg-greyscale-0 w-6 h-6 flex items-center justify-center rounded-sm'
              >
                <Icons.Edit className='w-3 h-3 text-greyscale-8' />
              </button>
            </div>
          )}
        </div>
      )
    }
    if (isImage || view === 'image') {
      return (
        <div className='relative w-full min-h-[144px] h-full overflow-hidden border rounded-lg'>
          <img
            src={filePath?.trim() ?? ''}
            alt='image'
            width={0}
            height={0}
            sizes='100vw'
            className='w-full max-h-[144px] object-contain'
          />
          {!disabled && (
            <div className='absolute bottom-1 right-2 z-20'>
              <button
                type='button'
                onClick={() => {
                  onCancel && onCancel(0)
                  cancelCallback && cancelCallback()
                }}
                disabled={disabled}
                className='cursor-pointer border border-greyscale-4 bg-greyscale-0 w-6 h-6 flex items-center justify-center rounded-sm'
              >
                <Icons.Edit className='w-3 h-3 text-greyscale-8' />
              </button>
            </div>
          )}
        </div>
      )
    }
    return (
      <UploadItem
        file={file}
        filename={file?.name ?? '-'}
        status={status}
        type={fileType}
        size={size}
        progress={progress}
        onCancel={() => {
          onCancel && onCancel(0)
          cancelCallback && cancelCallback()
        }}
        disabled={disabled}
      />
    )
  }
  return null
}

/**
 * UploadItems: Renders a list of files and any file rejection messages for multi-file uploads.
 */
const UploadItems = () => {
  const { files, maxFiles, fileRejections, disabled, onCancel, view, cancelCallback } = useUpload()

  return (
    <>
      {((Array.isArray(files) && files.length > 0 && maxFiles !== 1) ||
        (fileRejections && fileRejections.length > 0)) && (
        <ul className={cn('flex flex-col gap-2', [view === 'image' && 'grid grid-cols-5 items-center'])}>
          {maxFiles !== 1 &&
            Array.isArray(files) &&
            files.map((file: TFile, index: number) => {
              const finished = 'progress' in file ? file.progress === 100 || !file.progress : true
              const size = 'size' in file && file.size ? numberToBytes(file.size) : ''
              return (
                <UploadItem
                  key={index}
                  file={file}
                  filename={file.name}
                  status={finished ? 'finished' : 'uploading'}
                  progress={'progress' in file ? file.progress : 100}
                  size={size}
                  onCancel={() => {
                    onCancel && onCancel(index)
                    cancelCallback && cancelCallback()
                  }}
                  disabled={disabled}
                  view={view}
                />
              )
            })}
          {fileRejections && fileRejections.length > 0 && (
            <div className='flex flex-col gap-1 max-h-28 overflow-auto col-span-5'>
              {fileRejections.map((rejection, index) => {
                const { errors, file } = rejection
                const message = `${file.name} - ${errors.map((error) => error.message).join(', ')}`
                return <FormMessage key={index}>{message}</FormMessage>
              })}
            </div>
          )}
        </ul>
      )}
    </>
  )
}

/**
 * UploadContent: Shown inside the dropzone when no file is selected or for single file preview.
 */
const UploadContent = () => {
  const { files, placeholder, maxFiles, maxSize, view, disabled, onCancel, cancelCallback } = useUpload()
  const file = Array.isArray(files) ? files[0] : files
  const filePath = useFileUrl(file)

  if (files && (files instanceof File || (Array.isArray(files) && files.length > 0)) && maxFiles === 1) {
    const isImage = fileExtensionReader(file?.name ?? '') === 'image'
    if (isImage || view === 'image') {
      return (
        <div className='relative w-full h-full overflow-hidden border rounded-lg'>
          <img
            src={filePath?.trim() ?? ''}
            alt={file?.name ?? ''}
            width={0}
            height={0}
            sizes='100vw'
            className='w-full max-h-[144px] object-cover'
          />
          {!disabled && (
            <div className='absolute bottom-1 right-2 z-20'>
              <button
                type='button'
                onClick={() => {
                  onCancel && onCancel(0)
                  cancelCallback && cancelCallback()
                }}
                disabled={disabled}
                className='cursor-pointer border border-greyscale-4 bg-greyscale-0 w-6 h-6 flex items-center justify-center rounded-sm'
              >
                <Icons.Edit className='w-3 h-3 text-greyscale-8' />
              </button>
            </div>
          )}
        </div>
      )
    }
    return (
      <div className='flex flex-col max-w-[190px] items-center justify-center gap-1 text-center mx-auto plabs-caption-regular-14'>
        <div className='relative max-w-min'>
          <UploadIcon type={fileExtensionReader(file?.name ?? '')} />
          <button
            type='button'
            onClick={() => {
              onCancel && onCancel(0)
              cancelCallback && cancelCallback()
            }}
            disabled={disabled}
            className='absolute top-0 right-0 cursor-pointer rounded-full bg-greyscale-8 w-5 h-5 flex items-center justify-center'
          >
            <Icons.X className='w-3 h-3 text-greyscale-0' />
          </button>
        </div>
        <DownloadLink href={filePath ?? '#'} name={file?.name ?? 'filename'} />
      </div>
    )
  }
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center gap-3 text-center mx-auto plabs-title-regular-14 text-greyscale-8',
      )}
    >
      <div
        className='w-10 h-10 rounded-lg bg-white flex items-center justify-center'
        style={{ boxShadow: '0px 1px 2px 0px #1018280D' }}
      >
        <Icons.Upload className='text-greyscale-8' />
      </div>
      <div className='flex flex-col items-center justify-center gap-1'>
        {placeholder ? (
          <span>{placeholder}</span>
        ) : (
          <span>
            <span>Click to upload</span> or drag & drop
          </span>
        )}
        <span>{`Maximum file size ${numberToBytes(maxSize, 0)}`}</span>
      </div>
    </div>
  )
}

/** UploadIcon: Renders an icon based on file type. */
const UploadIcon = ({ type }: { type: string }) => {
  switch (type) {
    case 'pdf':
      return <Icons.Upload className='w-10 h-10 text-main' />
    case 'excel':
      return <Icons.Upload className='w-10 h-10 text-main' />
    case 'word':
      return <Icons.Upload className='w-10 h-10 text-main' />
    default:
      return <Icons.Upload className='w-10 h-10 text-main' />
  }
}

/**
 * Custom hook to generate a memoized URL for a File object and revoke it on cleanup.
 * For FileValue objects (which now store the file path), it returns that.
 */
const useFileUrl = (file: TFile | undefined): string | undefined => {
  const [url, setUrl] = useState<string | undefined>(undefined)
  useEffect(() => {
    if (!file) {
      setUrl(undefined)
      return
    }
    if (file instanceof File) {
      const objectUrl = URL.createObjectURL(file)
      setUrl(objectUrl)
      return () => {
        URL.revokeObjectURL(objectUrl)
      }
    } else {
      if (file.path.includes('https://') || file.path.includes('http://')) {
        setUrl(file.path)
      } else {
        setUrl(`${process.env.NEXT_PUBLIC_API_URL}/storage/file/open/${file.path}`)
      }
    }
  }, [file])
  return url
}
