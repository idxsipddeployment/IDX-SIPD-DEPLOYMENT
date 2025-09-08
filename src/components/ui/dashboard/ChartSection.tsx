import { ReactNode, useState } from 'react'
import CardBorder from '@/components/ui/card/cardBorder'
import ToggleButtonGroup from '@/components/ui/button/ToggleButtonGroup'
import { Button } from '@/components/ui/button/button'
import { Icons } from '@/components/ui/icons'
import ExportDialog from '@/components/ui/dialog/exportDialog'

interface ChartSectionProps {
  title: string
  subtitle?: string
  icon: ReactNode
  chart: ReactNode
  recapCard: ReactNode
  showInvoiceType?: boolean
  invoiceType?: string
  onInvoiceTypeChange?: (value: string) => void
  showTimeRange?: boolean
  timeRange?: string
  onTimeRangeChange?: (value: string) => void
  showExport?: boolean
  showDetails?: boolean
  showFilterTabs?: boolean
  filterTabs?: { value: string; label: string }[]
  activeFilterTab?: string
  onFilterTabChange?: (value: string) => void
}

const ChartSection = ({
  title,
  subtitle,
  icon,
  chart,
  recapCard,
  showInvoiceType = false,
  invoiceType,
  onInvoiceTypeChange,
  showTimeRange = true,
  timeRange,
  onTimeRangeChange,
  showExport = true,
  showDetails = true,
  showFilterTabs = false,
  filterTabs = [],
  activeFilterTab,
  onFilterTabChange,
}: ChartSectionProps) => {
  const invoiceTypeOptions = [
    { value: 'issued', label: 'Issued' },
    { value: 'paid', label: 'Paid' },
  ]

  const timeRangeOptions = [
    { value: 'monthly', label: 'Monthly' },
    { value: 'yearly', label: 'Yearly' },
  ]

  return (
    <CardBorder className='w-full h-full space-y-6 bg-greyscale-0'>
      <div className='w-full flex items-center justify-between'>
        <div className='flex items-center gap-2'>
          {icon}
          <h2 className='plabs-title-semibold-16 text-greyscale-10'>{title}</h2>
        </div>
        <div className='flex items-center gap-3'>
          {showFilterTabs && filterTabs.length > 0 && activeFilterTab && onFilterTabChange && (
            <div className='flex items-center gap-2'>
              {filterTabs.map((tab) => (
                <button
                  key={tab.value}
                  onClick={() => onFilterTabChange(tab.value)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                    activeFilterTab === tab.value
                      ? 'bg-greyscale-10 text-white'
                      : 'bg-greyscale-2 text-greyscale-7 hover:bg-greyscale-3'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          )}
          {showInvoiceType && invoiceType && onInvoiceTypeChange && (
            <ToggleButtonGroup options={invoiceTypeOptions} value={invoiceType} onChange={onInvoiceTypeChange} />
          )}
          {showTimeRange && timeRange && onTimeRangeChange && (
            <ToggleButtonGroup options={timeRangeOptions} value={timeRange} onChange={onTimeRangeChange} />
          )}
          {showExport && (
            <Button
              icon={<Icons.Download className='w-4 h-4' />}
              className='btn-outline-greyscale btn-sm'
              iconPosition='left'
            >
              Export
            </Button>
          )}
          {showDetails && (
            <Button
              icon={<Icons.MoveUpRight className='w-4 h-4' />}
              className='btn-outline-greyscale btn-sm'
              iconPosition='right'
            >
              See Details
            </Button>
          )}
        </div>
      </div>
      <div className='flex flex-row gap-4'>
        <div className='w-[60%]'>{chart}</div>
        <div className='w-[40%]'>{recapCard}</div>
      </div>
    </CardBorder>
  )
}

export default ChartSection
