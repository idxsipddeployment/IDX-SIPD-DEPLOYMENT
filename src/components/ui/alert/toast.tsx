import { toast as sonnerToast } from 'sonner'
import React from 'react'
import { AlertBody, AlertButton, AlertContainer, AlertTitle } from './alert'
import { Icons } from '../icons'

interface ToastProps {
  title?: string
  body?: string
  action?: string
  callback?: () => void
}

const Info = ({ title = 'This is an info alerts', body, action = '', callback }: ToastProps) =>
  sonnerToast.custom((t) => (
    <AlertContainer className='bg-blue-0'>
      <div className='flex gap-2'>
        <Icons.Info className='min-w-[20px] max-w-[20px] min-h-[20px] max-h-[20px] text-blue-7' />
        <div className='flex flex-col gap-1'>
          <AlertTitle className='text-blue-7'>{title ?? 'This is an alerts'}</AlertTitle>
          {body && <AlertBody className='text-blue-6 text-wrap'>{body}</AlertBody>}
        </div>
      </div>
      {action && (
        <AlertButton
          onClick={() => {
            if (callback) callback()
            sonnerToast.dismiss(t)
          }}
          className='btn-blue'
        >
          {action}
        </AlertButton>
      )}
    </AlertContainer>
  ))

const Success = ({ title = 'This is a success alerts', body, action = '', callback }: ToastProps) =>
  sonnerToast.custom((t) => (
    <AlertContainer className='bg-green-0'>
      <div className='flex gap-2'>
        <Icons.CircleCheck className='min-w-[20px] max-w-[20px] min-h-[20px] max-h-[20px] text-green-7' />
        <div className='flex flex-col gap-1'>
          <AlertTitle className='text-green-7'>{title ?? 'This is an alerts'}</AlertTitle>
          {body && <AlertBody className='text-green-6'>{body}</AlertBody>}
        </div>
      </div>
      {action && (
        <AlertButton
          onClick={() => {
            if (callback) callback()
            sonnerToast.dismiss(t)
          }}
          className='btn-green'
        >
          {action}
        </AlertButton>
      )}
    </AlertContainer>
  ))

const ErrorToast = ({ title = 'This is an error alerts', body, action = '', callback }: ToastProps) =>
  sonnerToast.custom((t) => (
    <AlertContainer className='bg-red-1'>
      <div className='flex gap-2'>
        <Icons.TriangleAlert className='min-w-[20px] max-w-[20px] min-h-[20px] max-h-[20px] text-red-7' />
        <div className='flex flex-col gap-1'>
          <AlertTitle className='text-red-7'>{title ?? 'This is an alerts'}</AlertTitle>
          {body && <AlertBody className='text-red-6'>{body}</AlertBody>}
        </div>
      </div>
      {action && (
        <AlertButton
          onClick={() => {
            if (callback) callback()
            sonnerToast.dismiss(t)
          }}
          className='btn-red'
        >
          {action}
        </AlertButton>
      )}
    </AlertContainer>
  ))

const toast = {
  info: Info,
  success: Success,
  error: ErrorToast,
}

export { toast }
