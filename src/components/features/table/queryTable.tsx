import { useMemo } from 'react'
import { ColumnDef } from '@tanstack/react-table'

import { useGetUsers } from '@/query/user'
import { TableUser } from '@/schemas/user'

import Cell from '@/components/ui/table/cells'
import DataTable from '@/components/ui/table/dataTable'

const QueryTable = () => {
  const { data, isLoading } = useGetUsers()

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
        cell: (info: any) => <Cell.Name value={info.getValue()} />,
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
        accessorKey: 'lastName',
        id: 'lastName',
        header: 'File',
        cell: (info: any) => <Cell.File value={info.getValue()} />,
        enableSorting: false,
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

  return <DataTable dataQuery={data} columns={columns} isLoading={isLoading} />
}

export default QueryTable
