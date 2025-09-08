import { ReactNode, useState } from 'react'
import CardBorder from '@/components/ui/card/cardBorder'
import { Button } from '@/components/ui/button/button'
import { Icons } from '@/components/ui/icons'
import ExportDialog from '@/components/ui/dialog/exportDialog'

interface StatCard {
  title: string
  value: string | number
  unit: string
  change: number
  isPositive: boolean
  icon: ReactNode
}

interface InsightsSectionProps {
  title: string
  subtitle?: string
  icon: ReactNode
  stats: StatCard[]
  chart: ReactNode
  showExport?: boolean
  showFilter?: boolean
  onFilter?: () => void
}

const InsightsSection = ({
  title,
  subtitle,
  icon,
  stats,
  chart,
  showExport = true,
  showFilter = true,
  onFilter,
}: InsightsSectionProps) => {
  const [isExportDialogOpen, setIsExportDialogOpen] = useState(false)

  const handleExport = (filename: string) => {
    console.log('Exporting insights data:', filename)
    // Add your export logic here
  }

  return (
    <>
      <CardBorder className='w-full h-full space-y-6 bg-greyscale-0'>
        <div className='w-full flex items-center justify-between'>
          <div className='flex items-center gap-2'>
            {icon}
            <h2 className='plabs-title-semibold-16 text-greyscale-10'>
              {title}
              {subtitle && <span className='plabs-title-semibold-12 ml-1'>{subtitle}</span>}
            </h2>
          </div>
          <div className='flex items-center gap-3'>
            {showFilter && (
              <Button
                icon={<Icons.Filter className='w-4 h-4' />}
                className='btn-outline-greyscale btn-sm'
                iconPosition='left'
                onClick={onFilter}
              >
                Filter
              </Button>
            )}
            {showExport && (
              <Button
                icon={<Icons.Download className='w-4 h-4' />}
                className='btn-outline-greyscale btn-sm'
                iconPosition='left'
                onClick={() => setIsExportDialogOpen(true)}
              >
                Export
              </Button>
            )}
          </div>
        </div>

        <div className='grid grid-cols-5 gap-6'>
          {/* Left sidebar with stats */}
          <div className='col-span-1 space-y-4'>
            {stats.map((stat, index) => (
              <CardBorder key={index} className='p-4 bg-greyscale-0.5'>
                <div className='space-y-3'>
                  {/* Icon and change indicator */}
                  <div className='flex items-center justify-between'>
                    <div className='p-2 bg-greyscale-1 rounded-lg'>{stat.icon}</div>
                    <div className='flex items-center gap-1'>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          stat.isPositive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {stat.isPositive ? '+' : ''}
                        {stat.change}%
                      </span>
                    </div>
                  </div>

                  {/* Title */}
                  <div>
                    <h3 className='plabs-body-medium-12 text-greyscale-6 mb-1'>{stat.title}</h3>
                    <div className='flex items-baseline gap-1'>
                      <span className='plabs-title-bold-24 text-greyscale-10'>{stat.value}</span>
                      <span className='plabs-body-medium-12 text-greyscale-6'>{stat.unit}</span>
                    </div>
                  </div>

                  {/* Mini chart placeholder */}
                  <div className='h-8 flex items-end gap-1'>
                    {Array.from({ length: 8 }).map((_, i) => (
                      <div
                        key={i}
                        className={`flex-1 rounded-sm ${stat.isPositive ? 'bg-red-200' : 'bg-gray-200'}`}
                        style={{
                          height: `${Math.random() * 100 + 20}%`,
                        }}
                      />
                    ))}
                  </div>
                </div>
              </CardBorder>
            ))}
          </div>

          {/* Main chart area */}
          <div className='col-span-4'>
            <CardBorder className='h-full p-6 bg-greyscale-0.5'>
              <div className='space-y-4'>
                <div className='flex items-center justify-between'>
                  <h3 className='plabs-title-semibold-16 text-greyscale-10'>Product Analytics</h3>
                  <Button
                    icon={<Icons.Filter className='w-4 h-4' />}
                    className='btn-outline-greyscale btn-sm border-none'
                    iconPosition='left'
                    onClick={onFilter}
                  >
                    Filter
                  </Button>
                </div>
                <div className='h-[300px]'>{chart}</div>
              </div>
            </CardBorder>
          </div>
        </div>
      </CardBorder>

      {/* Export Dialog */}
      <ExportDialog
        isOpen={isExportDialogOpen}
        onClose={() => setIsExportDialogOpen(false)}
        onSubmit={handleExport}
        title={`Export ${title}`}
        defaultFilename='insightsData.xlsx'
      />
    </>
  )
}

export default InsightsSection
