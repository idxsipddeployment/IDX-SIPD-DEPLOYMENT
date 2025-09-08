import { useMemo, useState } from 'react'
import { useRouter } from 'next/router'
import { ColumnDef } from '@tanstack/react-table'
import TableCard from '@/components/ui/table/tableCard'
import Cell from '@/components/ui/table/cells'
import { Icons } from '@/components/ui/icons'
import { Button } from '@/components/ui/button/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdownMenu'

interface SubscriptionData {
  id: string
  licenseeName: string
  productName: string
  productType: string
  price: string
  picIdx: string
  status: string
  submitDate: string
}

const DUMMY_DATA: SubscriptionData[] = [
  {
    id: '1',
    licenseeName: 'PT Bank Central Asia TBK',
    productName: 'IDX Equity Real Time 5 L...',
    productType: 'IDX Market Data',
    price: 'IDR 1,956,830.00',
    picIdx: '',
    status: 'Need Approval',
    submitDate: '09 August 2024 12:40:28',
  },
  {
    id: '2',
    licenseeName: 'Stark Enterprise Pte Ltd',
    productName: 'IDX Derivative EoD',
    productType: 'IDX Index License',
    price: 'Rp 3.000.000',
    picIdx: '',
    status: 'Need Approval',
    submitDate: '09 August 2024 12:40:28',
  },
  {
    id: '3',
    licenseeName: 'PT Bank Central Asia TBK',
    productName: 'IDX Equity Real Time 5 L...',
    productType: 'IDX Market Data',
    price: 'IDR 1,956,830.00',
    picIdx: 'Dimas Adhikoro',
    status: 'On Progress',
    submitDate: '09 August 2024 12:40:28',
  },
  {
    id: '4',
    licenseeName: 'Stark Enterprise Pte Ltd',
    productName: 'IDX Equity Real Time 5 Level Market Depth',
    productType: 'IDX Market Data',
    price: 'USD 1.500',
    picIdx: '',
    status: 'Waiting Approval',
    submitDate: '09 August 2024 12:40:28',
  },
  {
    id: '5',
    licenseeName: 'PT Bank Central Asia TBK',
    productName: 'IDX Equity Real Time 5 L...',
    productType: 'IDX Market Data',
    price: 'IDR 1,956,830.00',
    picIdx: 'Dimas Adhikoro',
    status: 'Approved',
    submitDate: '09 August 2024 12:40:28',
  },
  {
    id: '6',
    licenseeName: 'Stark Enterprise Pte Ltd',
    productName: 'IDX Derivative EoD',
    productType: 'IDX Index License',
    price: 'Rp 3.000.000',
    picIdx: '',
    status: 'Need Approval',
    submitDate: '09 August 2024 12:40:28',
  },
  {
    id: '7',
    licenseeName: 'PT Bank Central Asia TBK',
    productName: 'IDX Equity Real Time 5 L...',
    productType: 'IDX Market Data',
    price: 'IDR 1,956,830.00',
    picIdx: 'Dimas Adhikoro',
    status: 'On Progress',
    submitDate: '09 August 2024 12:40:28',
  },
  {
    id: '8',
    licenseeName: 'Stark Enterprise Pte Ltd',
    productName: 'IDX Equity Real Time 5 Level Market Depth',
    productType: 'IDX Market Data',
    price: 'USD 1.500',
    picIdx: '',
    status: 'Waiting Approval',
    submitDate: '09 August 2024 12:40:28',
  },
  {
    id: '9',
    licenseeName: 'PT Bank Central Asia TBK',
    productName: 'IDX Equity Real Time 5 L...',
    productType: 'IDX Market Data',
    price: 'IDR 1,956,830.00',
    picIdx: 'Dimas Adhikoro',
    status: 'Waiting Approval',
    submitDate: '09 August 2024 12:40:28',
  },
  {
    id: '10',
    licenseeName: 'Stark Enterprise Pte Ltd',
    productName: 'IDX Derivative EoD',
    productType: 'IDX Index License',
    price: 'Rp 3.000.000',
    picIdx: '',
    status: 'Need Approval',
    submitDate: '09 August 2024 12:40:28',
  },
  {
    id: '11',
    licenseeName: 'PT Bank Central Asia TBK',
    productName: 'IDX Equity Real Time 5 L...',
    productType: 'IDX Market Data',
    price: 'IDR 1,956,830.00',
    picIdx: 'Dimas Adhikoro',
    status: 'Approved',
    submitDate: '09 August 2024 12:40:28',
  },
  {
    id: '12',
    licenseeName: 'Stark Enterprise Pte Ltd',
    productName: 'IDX Equity Real Time 5 Level Market Depth',
    productType: 'IDX Market Data',
    price: 'USD 1.500',
    picIdx: '',
    status: 'Need Approval',
    submitDate: '09 August 2024 12:40:28',
  },
]

interface SubscriptionTableProps {
  data?: SubscriptionData[]
}

const SubscriptionTable = ({ data = DUMMY_DATA }: SubscriptionTableProps) => {
  const router = useRouter()

  const handleViewDetail = (id: string) => {
    router.push(`/licensee-approval/subscription/${id}`)
  }

  const handleDownloadAF = (id: string) => {
    console.log('Downloading AF for subscription:', id)
    // Handle download logic here
  }

  const columns = useMemo<ColumnDef<SubscriptionData, any>[]>(
    () => [
      {
        accessorKey: 'id',
        header: 'No.',
        cell: ({ row }) => <Cell.Text value={row.index + 1} />,
        size: 60,
      },
      {
        accessorKey: 'licenseeName',
        header: 'Licensee Name',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
        size: 200,
      },
      {
        accessorKey: 'productName',
        header: 'Product Name',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
        size: 250,
      },
      {
        accessorKey: 'productType',
        header: 'Product Type',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
        size: 150,
      },
      {
        accessorKey: 'price',
        header: 'Price',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
        size: 120,
      },
      {
        accessorKey: 'picIdx',
        header: 'PIC IDX',
        cell: ({ getValue }) => <Cell.Text value={getValue() || '-'} />,
        size: 120,
      },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: ({ getValue }) => <Cell.Status value={getValue() as string} />,
        size: 120,
      },
      {
        accessorKey: 'submitDate',
        header: 'Submit Date',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
        size: 180,
      },
      {
        id: 'action',
        header: 'Action',
        cell: ({ row }) => (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button className='h-8 w-8 p-0'>
                <Icons.Info className='text-gray-500 size-5' />
                <span className='sr-only'>Open menu</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align='end'>
              <DropdownMenuItem onClick={() => handleViewDetail(row.original.id)}>
                <Icons.EyeIcon2 className='mr-2 h-4 w-4' />
                Detail
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleDownloadAF(row.original.id)}>
                <Icons.Download className='mr-2 h-4 w-4' />
                Download AF
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ),
        size: 80,
      },
    ],
    [router],
  )

  return (
    <TableCard
      title='Subscription'
      icon={<Icons.ContractIcon className='w-5 h-5 text-brand' />}
      columns={columns}
      data={{ data: data }}
      isLoading={false}
      isServerSide={false}
      canExport={true}
      canImport={false}
      canFilter={true}
      canSearch={true}
      searchPlaceholder='Search Subscription'
    />
  )
}

export default SubscriptionTable
