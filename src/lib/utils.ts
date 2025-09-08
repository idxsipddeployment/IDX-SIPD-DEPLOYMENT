import { toast } from '@/components/ui/alert/toast'
import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const formatDateTime = (dateTimeString: string) => {
  if (!dateTimeString) return '-'
  try {
    const date = new Date(dateTimeString)

    // Check if date is valid
    if (isNaN(date.getTime())) {
      return dateTimeString
    }

    const weekday = date.toLocaleDateString('en-US', { weekday: 'short' })
    const day = date.getDate()
    const month = date.toLocaleDateString('en-US', { month: 'short' })
    const year = date.getFullYear()
    const hours = String(date.getHours()).padStart(2, '0')
    const minutes = String(date.getMinutes()).padStart(2, '0')

    return `${weekday}, ${day} ${month} ${year}, ${hours}:${minutes}`
  } catch (error) {
    return dateTimeString
  }
}

export const downloadFile = async (src: string, customFilename?: string) => {
  try {
    // Fetch the image as a blob. Ensure the server supports CORS for this resource.
    const response = await fetch(src, { mode: 'cors' })
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    const blob = await response.blob()

    // Create a local URL for the blob object
    const url = window.URL.createObjectURL(blob)

    // Create a temporary anchor element with the download attribute
    const link = document.createElement('a')
    link.href = url

    // Use custom filename if provided, otherwise extract from URL
    link.download = customFilename || src.substring(src.lastIndexOf('/') + 1) || 'download'

    // Append the anchor to the document and programmatically trigger a click
    document.body.appendChild(link)
    link.click()

    // Clean up the URL object and remove the temporary anchor
    window.URL.revokeObjectURL(url)
    document.body.removeChild(link)
  } catch (error) {
    toast.error({ title: `Download failed` })
  }
}
