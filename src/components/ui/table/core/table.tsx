import { Header, Row, Table as TableType, flexRender } from '@tanstack/react-table'
import {
  Table as TableContainer,
  TableBody,
  TableCell,
  TableEmpty,
  TableHead,
  TableHeader,
  TableRow,
  TableSkeleton,
} from '@/components/ui/table/core'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { cn } from '@/lib/utils'

interface TableProps<TData> {
  table: TableType<TData>
  isLoading?: boolean
  handleSort: (id: string) => void
  isServerSide?: boolean
  onRowClick?: (row: Row<TData>) => void
  emptyPlaceholder?: string
  showSummaryRows?: boolean
  summaryData?: { subtotal?: string | null; ppn?: string | null; total?: string | null }
}

function Table<TData>({
  table,
  isLoading,
  handleSort,
  isServerSide = true,
  onRowClick,
  emptyPlaceholder,
  showSummaryRows = false,
  summaryData = {},
}: TableProps<TData> & {
  emptyPlaceholder?: string
  showSummaryRows?: boolean
  summaryData?: { subtotal?: string | null; ppn?: string | null; total?: string | null }
}) {
  const sortToggler = (header: Header<TData, unknown>, event: any) => {
    // @ts-ignore
    const id = header.column.columnDef.id || header.column.columnDef.accessorKey
    const sortable = header.column.columnDef.enableSorting

    const toggleSortingHandler = header.column?.getToggleSortingHandler()
    if (toggleSortingHandler) {
      toggleSortingHandler(event)
    }

    if (id && sortable && isServerSide) {
      handleSort(id)
    }
  }

  return (
    <TableContainer>
      <TableHeader>
        {table.getHeaderGroups().map((header) => (
          <TableRow key={header.id}>
            {header.headers.map((header) => {
              return (
                <TableHead
                  key={header.id}
                  style={{ position: 'relative', width: header.getSize() }}
                  className='bg-greyscale-0 text-greyscale-8 text-left plabs-title-medium-14'
                >
                  {header.isPlaceholder ? null : (
                    <div
                      onClick={(event) => sortToggler(header, event)}
                      className={`${
                        header.column.getCanSort() ? 'cursor-pointer ' : ''
                      } flex items-center gap-1 select-none`}
                    >
                      {flexRender(header.column.columnDef.header, header.getContext())}
                      {header.column.getIsSorted() === 'asc' || header.column.getIsSorted() === 'desc' ? (
                        <div className='flex flex-col items-center justify-center '>
                          <ChevronUp
                            className={cn(
                              'w-2.5 h-2.5',
                              header.column.getIsSorted() === 'asc' ? 'text-neutral-100' : 'text-neutral-200',
                            )}
                          />
                          <ChevronDown
                            className={cn(
                              'w-2.5 h-2.5',
                              header.column.getIsSorted() === 'desc' ? 'text-neutral-100' : 'text-neutral-200',
                            )}
                          />
                        </div>
                      ) : null}
                    </div>
                  )}
                  {header.column.getCanResize() && (
                    <div
                      onMouseDown={header.getResizeHandler()}
                      onTouchStart={header.getResizeHandler()}
                      className={`resizer ${header.column.getIsResizing() ? 'isResizing' : ''}`}
                    ></div>
                  )}
                </TableHead>
              )
            })}
          </TableRow>
        ))}
      </TableHeader>
      <TableBody>
        {table.getRowModel().rows.length === 0 && !isLoading ? (
          <TableEmpty totalColumns={table.getAllColumns().length} emptyPlaceholder={emptyPlaceholder} />
        ) : !table.getRowModel().rows.length || isLoading ? (
          <TableSkeleton totalRow={table.getState().pagination.pageSize} totalColumns={table.getAllColumns().length} />
        ) : (
          table.getRowModel().rows.map((row) => (
            <TableRow key={row.id} className='even:bg-greyscale-1'>
              {row.getVisibleCells().map((cell) => (
                <TableCell
                  key={cell.id}
                  style={{ width: `${cell.column.columnDef.size}px` }}
                  className=' px-6 py-5 plabs-title-regular-14 text-greyscale-8'
                  onClick={() => {
                    if (onRowClick) {
                      onRowClick(row)
                    }
                  }}
                >
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </TableCell>
              ))}
            </TableRow>
          ))
        )}
        {/* Render summary rows if enabled */}
        {showSummaryRows && (
          <>
            {summaryData?.subtotal && (
              <TableRow className='bg-greyscale-1'>
                <TableCell colSpan={table.getAllColumns().length - 1} className='text-right pr-6'>
                  Subtotal
                </TableCell>
                <TableCell className='text-right'>{summaryData.subtotal}</TableCell>
              </TableRow>
            )}
            {summaryData?.ppn && (
              <TableRow className='bg-greyscale-1'>
                <TableCell colSpan={table.getAllColumns().length - 1} className='text-right pr-6'>
                  Ppn
                </TableCell>
                <TableCell className='text-right'>{summaryData.ppn}</TableCell>
              </TableRow>
            )}
            {summaryData?.total && (
              <TableRow className='bg-greyscale-1'>
                <TableCell colSpan={table.getAllColumns().length - 1} className='text-right pr-6 font-bold'>
                  Total
                </TableCell>
                <TableCell className='text-right font-bold'>{summaryData.total}</TableCell>
              </TableRow>
            )}
          </>
        )}
      </TableBody>
    </TableContainer>
  )
}

export default Table
