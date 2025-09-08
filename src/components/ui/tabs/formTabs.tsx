import { cn } from '@/lib/utils'
import { Icons } from '@/components/ui/icons'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs/tabs'
import { useState } from 'react'

export interface FormTab {
  value: string
  label: string
  status: string
  step: number
  content: any
}

interface FormTabsProps {
  tabs: FormTab[]
  defaultValue: string
  onStepChange?: (step: string) => void
  className?: string
  value?: string
  onValueChange?: (value: string) => void
}

const FormTabs = ({ tabs, defaultValue, className, onStepChange, value, onValueChange }: FormTabsProps) => {
  const [internalValue, setInternalValue] = useState(defaultValue)
  const isControlled = value !== undefined && onValueChange !== undefined
  const activeValue = isControlled ? value : internalValue

  const handleStep = (val: string) => {
    if (isControlled) {
      onValueChange?.(val)
    } else {
      setInternalValue(val)
    }
    onStepChange?.(val)
  }

  return (
    <Tabs defaultValue={defaultValue} value={activeValue} className={cn('w-full flex flex-col gap-6', className)}>
      <TabsList className='flex w-full p-0 overflow-x-auto h-auto min-h-[105px] md:min-h-[82px] items-start bg-white'>
        {tabs.map((tab, idx) => {
          const isActive = activeValue === tab.value
          const isDone = tab.status === 'Done'

          return (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              onClick={() => handleStep(tab.value)}
              className={cn(
                'flex-1 flex flex-col gap-2 items-start px-3 py-4 border-l border-t border-b border-b-greyscale-3 last:border-r border-greyscale-3 first:rounded-l-xl last:rounded-r-xl cursor-pointer',
                'data-[state=active]:border-b-4 data-[state=active]:border-b-brand data-[state=active]:-mb-[3px]',
              )}
            >
              <div className='flex items-center gap-4 justify-between w-full'>
                <div
                  className={cn('plabs-title-medium-12 text-greyscale-4', [
                    isActive && 'text-brand',
                    isDone && 'text-green',
                  ])}
                >
                  {isDone ? tab.status : isActive ? 'On Progress' : tab.status}
                </div>
                <div className='plabs-caption-regular-10 text-greyscale-5'>
                  {tab.step} from {tabs.length}
                </div>
              </div>
              <div className='flex items-center gap-4 w-full justify-between'>
                <div className='plabs-title-medium-16 text-greyscale-8'>{tab.label}</div>
                {isDone && <Icons.Check className='w-3 h-3 text-green' />}
              </div>
            </TabsTrigger>
          )
        })}
      </TabsList>
      {tabs.map((tab) => (
        <TabsContent key={tab.value} value={tab.value} className='mt-0'>
          {tab.content}
        </TabsContent>
      ))}
    </Tabs>
  )
}

export default FormTabs
