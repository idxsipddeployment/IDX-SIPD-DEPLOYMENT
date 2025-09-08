import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import DataTable from '@/components/ui/table/dataTable'
import { ColumnDef } from '@tanstack/react-table'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useMemo } from 'react'

const TierTable = () => {
  const router = useRouter()
  const { id, useId } = router.query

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
        accessorKey: 'tier_name',
        header: 'Tier',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: false,
        size: 150,
      },
      {
        accessorKey: 'description',
        header: 'Description',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: false,
        size: 300,
      },

      {
        id: 'action',
        header: 'Action',
        cell: ({ row }) => (
          <Link
            href={`/product/product-control/usage-purpose/${id}/intended-use/${useId}/tier/${row.original.id}`}
            className='w-min'
          >
            <Icons.InfoIcon className='text-gray-500 size-5' />
          </Link>
        ),
        enableSorting: false,
        size: 80,
      },
    ],
    [id, useId],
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

export default TierTable

const DUMMY_DATA = [
  {
    id: 1,
    tier_name: 'Tier 1',
    description: 'Number of Index,  ≤ 10',
  },
  {
    id: 2,
    tier_name: 'Tier 2',
    description: 'Number of Index ≤ 20',
  },
  {
    id: 3,
    tier_name: 'Tier 3',
    description: 'Number of Index ≤ 30',
  },
  {
    id: 4,
    tier_name: 'Tier 4',
    description: 'Number of Index ≤ 40',
  },
]
