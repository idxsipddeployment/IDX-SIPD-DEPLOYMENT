import { useMemo } from 'react'
import { ColumnDef } from '@tanstack/react-table'

import { DUMMY_USER } from '@/CONSTANT/DATA/DUMMY_USER'
import { TableUser } from '@/schemas/user'

import DataTable from '@/components/ui/table/dataTable'
import Cell from '@/components/ui/table/cells'

const OfflineTable = () => {
  const columns = useMemo<ColumnDef<TableUser>[]>(
    () => [
      {
        accessorKey: 'id',
        header: 'ID',
        cell: ({ row }: any) => <Cell.Text value={row.index + 1} />,
        enableSorting: false,
        size: 100,
      },
      {
        accessorFn: (row: any) => `${row.firstName} ${row.lastName}`,
        id: 'firstName',
        header: 'Name',
        cell: (info: any) => <Cell.Text value={info.getValue()} />,
        enableSorting: false,
        size: 600,
      },
      {
        accessorKey: 'age',
        header: 'Age',
        cell: (info: any) => <Cell.Text value={info.getValue()} />,
        enableSorting: true,
        size: 150,
      },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: (info: any) => <Cell.Status value={info.getValue()} />,
        enableSorting: true,
        size: 200,
      },
      {
        accessorKey: 'created_date',
        header: 'Date',
        cell: (info: any) => <Cell.Date value={info.getValue()} />,
        enableSorting: true,
        size: 200,
      },
    ],
    [],
  )

  return <DataTable dataQuery={DUMMY_USER} columns={columns} isServerSide={false} />
}

export default OfflineTable
