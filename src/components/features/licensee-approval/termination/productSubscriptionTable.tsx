import { useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/router'
import { ColumnDef } from '@tanstack/react-table'
import TableCard from '@/components/ui/table/tableCard'
import Cell from '@/components/ui/table/cells'
import { Icons } from '@/components/ui/icons'
import { Button } from '@/components/ui/button/button'
import { useTableRowsSelection } from '@/hooks/useTableRowsSelection'
import Link from 'next/link'
import TerminateDialog from '@/components/ui/dialog/terminateDialog'
import DeclineDialog from '@/components/ui/dialog/declineDialog'

interface ProductSubscriptionData {
  id: string
  licenseeName: string
  licenseeEmail: string
  productName: string
  licenseeType: string
  price: string
  status: string
  requestDate: string
}

interface ProductSubscriptionTableProps {
  data?: ProductSubscriptionData[]
}

const DUMMY_DATA: ProductSubscriptionData[] = [
  {
    id: '1',
    licenseeName: 'PT Bank Central Asia TBK',
    licenseeEmail: 'admin@bca.co.id',
    productName: 'IDX Equity Real Time',
    licenseeType: 'Data Vendor',
    price: 'IDR 1,956,830.00',
    status: 'Need Approval',
    requestDate: '09 August 2024 12:40:28',
  },
  {
    id: '2',
    licenseeName: 'Stark Enterprise Pte Ltd',
    licenseeEmail: 'admin@stark.com',
    productName: 'IDX Derivative EoD',
    licenseeType: 'Exchange Member',
    price: 'USD 1.500',
    status: 'Need Approval',
    requestDate: '09 August 2024 12:40:28',
  },
  {
    id: '3',
    licenseeName: 'PT Bank Central Asia TBK',
    licenseeEmail: 'admin@bca.co.id',
    productName: 'IDX Equity Real Time',
    licenseeType: 'Data Vendor',
    price: 'IDR 1,956,830.00',
    status: 'Need Approval',
    requestDate: '09 August 2024 12:40:28',
  },
  {
    id: '4',
    licenseeName: 'Stark Enterprise Pte Ltd',
    licenseeEmail: 'admin@stark.com',
    productName: 'IDX Derivative EoD',
    licenseeType: 'Exchange Member',
    price: 'USD 1.500',
    status: 'Need Approval',
    requestDate: '09 August 2024 12:40:28',
  },
  {
    id: '5',
    licenseeName: 'PT Bank Central Asia TBK',
    licenseeEmail: 'admin@bca.co.id',
    productName: 'IDX Equity Real Time',
    licenseeType: 'Data Vendor',
    price: 'IDR 1,956,830.00',
    status: 'Need Approval',
    requestDate: '09 August 2024 12:40:28',
  },
  {
    id: '6',
    licenseeName: 'Stark Enterprise Pte Ltd',
    licenseeEmail: 'admin@stark.com',
    productName: 'IDX Derivative EoD',
    licenseeType: 'Exchange Member',
    price: 'USD 1.500',
    status: 'Need Approval',
    requestDate: '09 August 2024 12:40:28',
  },
  {
    id: '7',
    licenseeName: 'PT Bank Central Asia TBK',
    licenseeEmail: 'admin@bca.co.id',
    productName: 'IDX Equity Real Time',
    licenseeType: 'Data Vendor',
    price: 'IDR 1,956,830.00',
    status: 'Need Approval',
    requestDate: '09 August 2024 12:40:28',
  },
  {
    id: '8',
    licenseeName: 'Stark Enterprise Pte Ltd',
    licenseeEmail: 'admin@stark.com',
    productName: 'IDX Derivative EoD',
    licenseeType: 'Exchange Member',
    price: 'USD 1.500',
    status: 'Need Approval',
    requestDate: '09 August 2024 12:40:28',
  },
  {
    id: '9',
    licenseeName: 'PT Bank Central Asia TBK',
    licenseeEmail: 'admin@bca.co.id',
    productName: 'IDX Equity Real Time',
    licenseeType: 'Data Vendor',
    price: 'IDR 1,956,830.00',
    status: 'Need Approval',
    requestDate: '09 August 2024 12:40:28',
  },
  {
    id: '10',
    licenseeName: 'Stark Enterprise Pte Ltd',
    licenseeEmail: 'admin@stark.com',
    productName: 'IDX Derivative EoD',
    licenseeType: 'Exchange Member',
    price: 'USD 1.500',
    status: 'Need Approval',
    requestDate: '09 August 2024 12:40:28',
  },
  {
    id: '11',
    licenseeName: 'PT Bank Central Asia TBK',
    licenseeEmail: 'admin@bca.co.id',
    productName: 'IDX Equity Real Time',
    licenseeType: 'Data Vendor',
    price: 'IDR 1,956,830.00',
    status: 'Need Approval',
    requestDate: '09 August 2024 12:40:28',
  },
  {
    id: '12',
    licenseeName: 'Stark Enterprise Pte Ltd',
    licenseeEmail: 'admin@stark.com',
    productName: 'IDX Derivative EoD',
    licenseeType: 'Exchange Member',
    price: 'USD 1.500',
    status: 'Need Approval',
    requestDate: '09 August 2024 12:40:28',
  },
]

const ProductSubscriptionTable = ({ data = DUMMY_DATA }: ProductSubscriptionTableProps) => {
  const router = useRouter()
  const tableRef = useRef<any>(null)
  const { selectedRows, onRowSelectionChange, onAllRowsSelectionChange, onResetRowsSelection } = useTableRowsSelection()
  const [openDecline, setOpenDecline] = useState(false)
  const [openTerminate, setOpenTerminate] = useState(false)

  const handleDecline = (data: { notes: string }) => {
    console.log('Declined product subscription for:', selectedRows, 'with notes:', data.notes)
    setOpenDecline(false)
    if (tableRef.current) {
      onResetRowsSelection(tableRef.current)
    }
  }

  const handleTerminate = () => {
    console.log('Terminated product subscription for:', selectedRows)
    setOpenTerminate(false)
    if (tableRef.current) {
      onResetRowsSelection(tableRef.current)
    }
  }

  const columns = useMemo<ColumnDef<ProductSubscriptionData, any>[]>(
    () => [
      {
        id: 'select',
        header: ({ table }: { table: any }) => {
          tableRef.current = table
          return (
            <Cell.Checkbox
              {...{
                checked: table.getIsAllRowsSelected(),
                indeterminate: table.getIsSomeRowsSelected(),
                onChange: onAllRowsSelectionChange(table),
              }}
            />
          )
        },
        cell: ({ row }) => (
          <div className='px-1'>
            <Cell.Checkbox
              {...{
                checked: row.getIsSelected(),
                disabled: !row.getCanSelect(),
                indeterminate: row.getIsSomeSelected(),
                onChange: onRowSelectionChange(row),
              }}
            />
          </div>
        ),
        size: 50,
      },
      {
        accessorKey: 'id',
        header: 'No.',
        cell: ({ row }) => <Cell.Text value={row.index + 1} />,
        size: 60,
      },
      {
        accessorKey: 'licenseeName',
        header: 'Licensee Name',
        cell: ({ row }) => <Cell.Text value={row.original.licenseeName} />,
        size: 200,
      },
      {
        accessorKey: 'licenseeEmail',
        header: 'Licensee Email',
        cell: ({ row }) => <Cell.Text value={row.original.licenseeEmail} />,
        size: 180,
      },
      {
        accessorKey: 'productName',
        header: 'Product Name',
        cell: ({ row }) => <Cell.Text value={row.original.productName} />,
        size: 200,
      },
      {
        accessorKey: 'licenseeType',
        header: 'Licensee Type',
        cell: ({ row }) => <Cell.Text value={row.original.licenseeType} />,
        size: 140,
      },
      {
        accessorKey: 'price',
        header: 'Price',
        cell: ({ row }) => <Cell.Text value={row.original.price} />,
        size: 140,
      },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: ({ row }) => <Cell.Status value={row.original.status} />,
        size: 120,
      },
      {
        accessorKey: 'requestDate',
        header: 'Request Date',
        cell: ({ row }) => <Cell.Text value={row.original.requestDate} />,
        size: 180,
      },
      {
        id: 'action',
        header: 'Action',
        cell: ({ row }) => (
          <Link href={`/licensee-approval/termination/${row.original.id}`}>
            <Icons.Info className='text-gray-500 size-5' />
            <span className='sr-only'>View Details</span>
          </Link>
        ),
        size: 80,
      },
    ],
    [onAllRowsSelectionChange, onRowSelectionChange],
  )

  return (
    <>
      <TableCard
        title='Product Subscription'
        icon={<Icons.ContractIcon className='w-5 h-5 text-brand' />}
        columns={columns}
        data={{ data: data }}
        isLoading={false}
        isServerSide={false}
        canExport={true}
        canImport={false}
        canFilter={true}
        canSearch={true}
        searchPlaceholder='Search Product'
        actionButtons={
          selectedRows.length > 0 && (
            <div className='flex gap-3'>
              <Button className='btn-outline-greyscale btn-sm' iconPosition='left' onClick={() => setOpenDecline(true)}>
                Declined
              </Button>
              <Button className='btn-red btn-sm' iconPosition='left' onClick={() => setOpenTerminate(true)}>
                Terminate
              </Button>
            </div>
          )
        }
      />

      {/* Dialogs */}
      <DeclineDialog
        isOpen={openDecline}
        onClose={() => setOpenDecline(false)}
        onDecline={handleDecline}
        title='Declined Product Subscription'
        description='Are you sure you want to declined this product subscription? This action cannot be undone.'
      />
      <TerminateDialog
        isOpen={openTerminate}
        onClose={() => setOpenTerminate(false)}
        onSubmit={handleTerminate}
        type='product'
      />
    </>
  )
}

export default ProductSubscriptionTable
