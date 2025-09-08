import { useEffect, useMemo, useRef, useState } from 'react'
import { ColumnDef, RowSelectionState } from '@tanstack/react-table'

import { useGetUsers, useGetUsersDND } from '@/query/user'
import { useTableRowsSelection } from '@/hooks/useTableRowsSelection'
import { TableUser } from '@/schemas/user'

import Cell from '@/components/ui/table/cells'
import DataTable from '@/components/ui/table/dataTable'
import { useSortable } from '@dnd-kit/sortable'
import { Equal } from 'lucide-react'
import { Button } from '@/components/ui/button/button'

const RowDragHandleCell = ({ rowId, disabled }: { rowId: string; disabled?: boolean }) => {
  const { attributes, listeners } = useSortable({
    id: rowId,
  })

  return (
    // Alternatively, you could set these attributes on the rows themselves
    <button className='text-primary-2-500' {...attributes} {...listeners} disabled={disabled}>
      <Equal />
    </button>
  )
}

const DragAndDrop = () => {
  const { data, isLoading } = useGetUsersDND()
  const [orderData, setOrderData] = useState<any[]>([])
  const [isChangeOrder, setIsChangeOrder] = useState<boolean>(false)

  useEffect(() => {
    if (!data?.data || !orderData.length) return

    // Fungsi untuk mengecek apakah urutan berbeda
    const isOrderDifferent = () => {
      return data?.data.some((item: any, index: number) => {
        return orderData[index]?.id !== item.id
      })
    }

    setIsChangeOrder(isOrderDifferent())
  }, [data, orderData])

  const handleChangeOrder = async () => {
    let index = 1
    orderData.forEach((item: any) => {
      item.order = index
      index++
    })

    console.log(orderData)
  }

  const columns = useMemo<ColumnDef<TableUser>[]>(
    () => [
      {
        id: 'drag-handle',
        header: '',
        cell: ({ row }: any) => <RowDragHandleCell rowId={row.id} />,
        size: 50,
      },
      {
        id: 'index',
        header: 'Order',
        cell: ({ row }: any) => <Cell.Text value={row.original.order} />,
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
    [],
  )

  return (
    <>
      {isChangeOrder && <Button onClick={handleChangeOrder}>Change Order</Button>}
      <DataTable
        dataQuery={data}
        columns={columns}
        isLoading={isLoading}
        isDraggable={true}
        withPagination={false}
        onChangeOrder={(data) => {
          setOrderData(data)
        }}
      />
    </>
  )
}

export default DragAndDrop
