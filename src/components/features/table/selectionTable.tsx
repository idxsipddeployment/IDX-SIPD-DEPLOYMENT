import { useMemo, useRef } from 'react'
import { ColumnDef, RowSelectionState } from '@tanstack/react-table'

import { useGetUsers } from '@/query/user'
import { useTableRowsSelection } from '@/hooks/useTableRowsSelection'
import { TableUser } from '@/schemas/user'

import Cell from '@/components/ui/table/cells'
import DataTable from '@/components/ui/table/dataTable'
import { Button } from '@/components/ui/button/button'

const Selection = () => {
  const tableRef = useRef<any>(null)
  const { data, isLoading } = useGetUsers()

  const { selectedRows, onRowSelectionChange, onAllRowsSelectionChange, onResetRowsSelection } =
    useTableRowsSelection<RowSelectionState>()

  const columns = useMemo<ColumnDef<TableUser>[]>(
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
        cell: ({ row }: any) => (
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
    [selectedRows],
  )

  return (
    <>
      {selectedRows.length > 0 && (
        <Button
          onClick={() => {
            if (tableRef.current) {
              onResetRowsSelection(tableRef.current)
            }
          }}
        >
          Reset Selection
        </Button>
      )}
      <DataTable dataQuery={data} columns={columns} isLoading={isLoading} />
    </>
  )
}

export default Selection

// Use This if you want to reset the selection
// Implement this to the onClick of the reset button

// if (tableRef.current) {
//   onResetRowsSelection(tableRef.current)
// }
