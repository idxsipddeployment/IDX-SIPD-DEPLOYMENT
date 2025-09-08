import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import DataTable from '@/components/ui/table/dataTable'
import { ColumnDef } from '@tanstack/react-table'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useMemo } from 'react'

const UsagePurposeIntendedUseTable = () => {
  const router = useRouter()
  const { id } = router.query

  const columns = useMemo<ColumnDef<any>[]>(
    () => [
      {
        accessorKey: 'id',
        header: 'No.',
        cell: ({ row }) => <Cell.Text value={row.index + 1} />,
        enableSorting: false,
        size: 60,
      },
      {
        accessorKey: 'usagePurposeDetail',
        header: 'Usage Purpose Detail',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: false,
        size: 150,
      },
      {
        accessorKey: 'intendedUse',
        header: 'Intended Use',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: false,
        size: 300,
      },

      {
        id: 'action',
        header: 'Action',
        cell: ({ row }) => (
          <Link href={`/product/product-control/usage-purpose/${id}/intended-use/${row.original.id}`} className='w-min'>
            <Icons.InfoIcon className='text-gray-500 size-5' />
          </Link>
        ),
        enableSorting: false,
        size: 80,
      },
    ],
    [id],
  )

  return (
    <DataTable
      dataQuery={{ data: DUMMY_DATA }}
      columns={columns}
      isLoading={false}
      isServerSide={false}
      withPagination={false}
    />
  )
}

export default UsagePurposeIntendedUseTable

const DUMMY_DATA = [
  {
    id: 1,
    usagePurposeDetail: 'Category 1',
    intendedUse: 'Algorithmic Trading',
  },
  {
    id: 2,
    usagePurposeDetail: 'Category 2',
    intendedUse: 'Investment analysis, Portfolio valuation, Risk Management, and Quantitative Analysis',
  },
  {
    id: 3,
    usagePurposeDetail: 'Category 3',
    intendedUse: 'Index Creation',
  },
  {
    id: 4,
    usagePurposeDetail: 'Category 4',
    intendedUse: 'The use of IDX Data Service is outside the scope of Categories 1-3',
  },
]
