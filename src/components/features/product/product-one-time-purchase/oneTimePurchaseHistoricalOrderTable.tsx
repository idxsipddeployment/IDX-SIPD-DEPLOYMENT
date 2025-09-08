import TableCard from '@/components/ui/table/tableCard'
import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import { ColumnDef } from '@tanstack/react-table'
import Link from 'next/link'
import { Button } from '@/components/ui/button/button'
import { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog/dialog'
import Form from '@/components/ui/form'
import { useForm } from 'react-hook-form'

interface OneTimePurchaseHistoricalOrder {
  id: number
  licenseeName: string
  period: string
  createdDate: string
  createdTime: string
  status: string
}

const columns: ColumnDef<OneTimePurchaseHistoricalOrder>[] = [
  {
    accessorKey: 'id',
    header: 'No.',
    cell: ({ row }) => <Cell.Text value={row.index + 1} />, // 1-based index
    size: 60,
  },
  {
    accessorKey: 'licenseeName',
    header: 'License Name',
    cell: (info) => <Cell.Text value={info.getValue() as string} />,
    size: 250,
  },
  {
    accessorKey: 'period',
    header: 'Period',
    cell: (info) => <Cell.Text value={info.getValue() as string} />,
    size: 120,
  },
  {
    accessorKey: 'date',
    header: 'Date',
    cell: ({ row }) => (
      <div className='flex flex-col'>
        <Cell.Text value={row.original.createdDate} />
        <Cell.Text value={row.original.createdTime} className='text-xs text-gray-500' />
      </div>
    ),
    size: 150,
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: (info) => <Cell.Status value={info.getValue() as string} />,
    size: 120,
  },
  {
    id: 'action',
    header: 'Action',
    cell: ({ row }) => (
      <Link href={`/product/product-one-time-purchase/order/${row.original.id}`}>
        <Icons.InfoIcon className='text-gray-500 size-5' />
        <span className='sr-only'>View Details</span>
      </Link>
    ),
    size: 80,
  },
]

const DUMMY_DATA: OneTimePurchaseHistoricalOrder[] = [
  {
    id: 1,
    licenseeName: 'PT Bank Central Asia TBK',
    period: 'April 2025',
    createdDate: '09 August 2024',
    createdTime: '12:46:28',
    status: 'Paid',
  },
  {
    id: 2,
    licenseeName: 'Stark Enterprise Pte Ltd',
    period: 'April 2025',
    createdDate: '09 August 2024',
    createdTime: '12:46:28',
    status: 'Waiting Payment',
  },
  {
    id: 3,
    licenseeName: 'PT Bank Central Asia TBK',
    period: 'April 2025',
    createdDate: '09 August 2024',
    createdTime: '12:46:28',
    status: 'Active',
  },
  {
    id: 4,
    licenseeName: 'Stark Enterprise Pte Ltd',
    period: 'April 2025',
    createdDate: '09 August 2024',
    createdTime: '12:46:28',
    status: 'Waiting Payment',
  },
  {
    id: 5,
    licenseeName: 'PT Bank Central Asia TBK',
    period: 'April 2025',
    createdDate: '09 August 2024',
    createdTime: '12:46:28',
    status: 'Active',
  },
  {
    id: 6,
    licenseeName: 'Stark Enterprise Pte Ltd',
    period: 'April 2025',
    createdDate: '09 August 2024',
    createdTime: '12:46:28',
    status: 'Unpaid',
  },
  {
    id: 7,
    licenseeName: 'PT Bank Central Asia TBK',
    period: 'April 2025',
    createdDate: '09 August 2024',
    createdTime: '12:46:28',
    status: 'Active',
  },
  {
    id: 8,
    licenseeName: 'Stark Enterprise Pte Ltd',
    period: 'April 2025',
    createdDate: '09 August 2024',
    createdTime: '12:46:28',
    status: 'Unpaid',
  },
  {
    id: 9,
    licenseeName: 'PT Bank Central Asia TBK',
    period: 'April 2025',
    createdDate: '09 August 2024',
    createdTime: '12:46:28',
    status: 'Active',
  },
  {
    id: 10,
    licenseeName: 'Stark Enterprise Pte Ltd',
    period: 'April 2025',
    createdDate: '09 August 2024',
    createdTime: '12:46:28',
    status: 'Unpaid',
  },
  {
    id: 11,
    licenseeName: 'PT Bank Central Asia TBK',
    period: 'April 2025',
    createdDate: '09 August 2024',
    createdTime: '12:46:28',
    status: 'Active',
  },
  {
    id: 12,
    licenseeName: 'Stark Enterprise Pte Ltd',
    period: 'April 2025',
    createdDate: '09 August 2024',
    createdTime: '12:46:28',
    status: 'Unpaid',
  },
]

const ProductHistoricalSettingsDialog = ({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (v: boolean) => void
}) => {
  const form = useForm({
    defaultValues: {
      period_start: '',
      price_idr: '',
      price_usd: '',
      terms_conditions: '',
    },
  })

  const onClose = () => {
    form.reset()
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className='max-w-6xl flex flex-col gap-6'>
        <DialogHeader>
          <DialogTitle className='plabs-title-medium-20 text-greyscale-8'>Product Historical Settings</DialogTitle>
        </DialogHeader>
        <Form form={form} onSave={() => {}} type='grid'>
          <Form.Calendar
            name='period_start'
            label='Period Start'
            placeholder='January 2022'
            tooltip='Start date for the historical period'
          />
          <Form.MultipleCurrency
            name='price'
            label='Price'
            currencies={['IDR', 'USD']}
            placeholder='0'
            tooltip='Price in multiple currencies'
          />
          <Form.Select
            name='terms_conditions'
            label='Terms & Conditions'
            tooltip='Select terms and conditions for the product'
            options={[{ label: 'Terms of Use IDX Market Data Log', value: 'Terms of Use IDX Market Data Log' }]}
          />
          <div className='flex justify-center gap-2 col-span-2'>
            <Form.Button type='button' className='btn-outline-greyscale w-full max-w-64' onClick={onClose}>
              Cancel
            </Form.Button>
            <Form.Button type='submit' className='btn-brand w-full max-w-64'>
              Save
            </Form.Button>
          </div>
        </Form>
      </DialogContent>
    </Dialog>
  )
}

const OneTimePurchaseHistoricalOrderTable = () => {
  const [dialogOpen, setDialogOpen] = useState(false)
  return (
    <>
      <TableCard
        title='Product One Time Purchase Historical Order'
        icon={<Icons.FolderIcon className='text-brand size-6' />}
        columns={columns}
        data={{ data: DUMMY_DATA }}
        isLoading={false}
        isServerSide={false}
        canExport={false}
        canImport={false}
        canFilter={true}
        canSearch={true}
        actionButtons={
          <div className='flex gap-2'>
            <Button className='btn-brand btn-sm' onClick={() => setDialogOpen(true)}>
              Product Historical Settings
            </Button>
          </div>
        }
      />
      <ProductHistoricalSettingsDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </>
  )
}

export default OneTimePurchaseHistoricalOrderTable
