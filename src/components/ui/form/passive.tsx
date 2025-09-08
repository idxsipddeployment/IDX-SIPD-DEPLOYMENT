import { cn } from '@/lib/utils'

const FormPassive = ({ children, label }: { children: React.ReactNode; label: string }) => {
  return (
    <div className='grid grid-cols-3 2xl:grid-cols-4 gap-6'>
      <div className='w-full flex gap-4'>
        <div className={cn('flex-1', 'text-greyscale-6 plabs-title-medium-16')}>{label}</div>
        {label && <div>:</div>}
      </div>
      {children}
    </div>
  )
}

const FormPassiveItem = ({ children, className }: { children: React.ReactNode; className?: string }) => {
  return (
    <div
      className={cn(
        'bg-greyscale-2 p-3 rounded-[4px] min-h-[42px] w-full plabs-caption-regular-14 text-greyscale-8',
        className,
      )}
    >
      {children}
    </div>
  )
}

export { FormPassive, FormPassiveItem }
