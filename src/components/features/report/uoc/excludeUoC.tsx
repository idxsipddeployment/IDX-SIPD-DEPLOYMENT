import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import TableCard from '@/components/ui/table/tableCard'
import { ColumnDef } from '@tanstack/react-table'
import { useMemo } from 'react'

const ExcludeUoC = () => {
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
        accessorKey: 'month',
        header: 'Month',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 120,
      },
      {
        accessorKey: 'price',
        header: 'Price',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 150,
      },
      {
        accessorKey: 'notes',
        header: 'Notes',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 200,
      },
      {
        accessorKey: 'userLevel',
        header: 'User Level',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 80,
      },
      {
        accessorKey: 'date',
        header: 'Date',
        cell: ({ row }) => (
          <div className='flex flex-col'>
            <Cell.Text value={row.original.date} />
            <Cell.Text value={row.original.time} className='text-xs text-gray-500' />
          </div>
        ),
        enableSorting: true,
        size: 120,
      },
    ],
    [],
  )

  return (
    <TableCard
      title='Exclude UoC'
      icon={<Icons.ContractIcon className='w-6 h-6 text-brand' />}
      columns={columns}
      data={{ data: DUMMY_LOG_DATA }}
      isLoading={false}
      isServerSide={false}
      canExport={false}
      canImport={false}
      canFilter={false}
      canSearch={false}
    />
  )
}

export default ExcludeUoC

const DUMMY_LOG_DATA = [
  {
    id: 1,
    month: 'April',
    price: 'IDR 3.000.000',
    notes: 'Belum beres dokumen',
    userLevel: 1,
    date: '09 August 2024',
    time: '12:40:28',
  },
  {
    id: 2,
    month: 'March',
    price: 'IDR 3.000.000',
    notes: 'Belum beres dokumen',
    userLevel: 1,
    date: '09 August 2024',
    time: '12:40:28',
  },
  {
    id: 3,
    month: 'Feb',
    price: 'IDR 3.000.000',
    notes: 'Belum beres dokumen',
    userLevel: 1,
    date: '09 August 2024',
    time: '12:40:28',
  },
  {
    id: 4,
    month: 'Jan',
    price: 'IDR 3.000.000',
    notes: 'Belum beres dokumen',
    userLevel: 1,
    date: '09 August 2024',
    time: '12:40:28',
  },
]
