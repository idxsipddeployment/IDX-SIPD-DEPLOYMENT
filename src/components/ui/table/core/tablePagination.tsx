import { Table } from '@tanstack/react-table'
import { Icons } from '../../icons'

interface TablePaginationProps<TData> {
  table: Table<TData>
  isLoading?: boolean
  handleGoToPage: (page: number) => void
  handleSetPageRows: (limit: number) => void
  isServerSide: boolean
  pageSizeOptions?: number[]
}

export default function TablePagination<TData>({
  table,
  isLoading,
  handleGoToPage,
  handleSetPageRows,
  isServerSide,
  pageSizeOptions = [10, 20, 30, 40, 50],
}: TablePaginationProps<TData>) {
  const pageIndex = table.getState().pagination.pageIndex
  const totalData = isServerSide ? table.getRowCount() : table?.options?.data?.length

  const handleNextPage = () => {
    table.nextPage()
    handleGoToPage(table.getState().pagination.pageIndex + 1)
  }

  const handlePreviousPage = () => {
    table.previousPage()
    handleGoToPage(table.getState().pagination.pageIndex - 1)
  }

  const handleFirstPage = () => {
    table.firstPage()
    handleGoToPage(0)
  }
  const handleLastPage = () => {
    table.lastPage()
    handleGoToPage(table.getPageCount() - 1)
  }

  const handleChangePageSize = (e: any) => {
    table.setPageSize(Number(e.target.value))
    handleSetPageRows(Number(e.target.value))
  }

  if (isLoading) {
    return null
  }

  return (
    <div data-table-pagination className='flex items-center justify-between flex-wrap gap-2 border-t py-3 px-6'>
      <div className='flex items-center'>
        <div className='mr-2 text-greyscale-8 plabs-title-medium-14'>Row each page</div>
        <select
          className='h-8 rounded-lg bg-greyscale-0.5 text-greyscale-8 plabs-title-medium-14 py-1'
          value={table.getState().pagination.pageSize}
          onChange={handleChangePageSize}
        >
          {pageSizeOptions?.map((pageSize) => (
            <option key={pageSize} value={pageSize}>
              {pageSize}
            </option>
          ))}
        </select>
      </div>
      <div className='flex items-center gap-4'>
        <div className='flex items-center gap-1'>
          <span className='text-greyscale-8 plabs-title-medium-14'>
            {(pageIndex || 0) * (table.getState().pagination.pageSize || 0) + 1} -{' '}
            {totalData - (pageIndex + 1) * table.getState().pagination.pageSize < 0
              ? totalData
              : (pageIndex + 1) * table.getState().pagination.pageSize}{' '}
            from {totalData || 0}
          </span>
        </div>
        <div className='flex flex-row items-center gap-1'>
          {/* Previos Button */}
          <button
            className={`disabled:border-neutral-60 rounded px-1.5 h-8 hover:bg-greyscale-2 duration-150 ease-in-out text-greyscale-9  ${
              pageIndex < 1 && 'cursor-not-allowed text-greyscale-7'
            }`}
            onClick={handlePreviousPage}
            disabled={!table.getCanPreviousPage() || pageIndex < 1}
          >
            <Icons.ArrowLeft className='w-4 h-4' />
          </button>

          {/* First page */}
          {table.getState().pagination.pageIndex + 1 >= 4 && (
            <div
              onClick={handleFirstPage}
              className='rounded-lg bg-white w-8 px-1.5 h-[34px] hover:cursor-pointer flex items-center justify-center hover:bg-greyscale-2 duration-150 ease-in-out'
            >
              <span className='plabs-title-medium-14 text-greyscale-9'>1</span>
            </div>
          )}

          {/* Icon for more page */}
          {table.getState().pagination.pageIndex + 1 >= 5 && (
            <div className='rounded-lg bg-white w-6 px-1.5 h-[34px] hover:cursor-pointer flex items-center justify-center'>
              <Icons.Ellipsis />
            </div>
          )}

          {/* 2 pages before */}
          {table.getState().pagination.pageIndex + 1 - 2 > 0 && (
            <div
              onClick={() => {
                table.setPageIndex(table.getState().pagination.pageIndex - 2)
                handleGoToPage(table.getState().pagination.pageIndex - 2)
              }}
              className='rounded-lg bg-white w-8 px-1.5 h-[34px] hover:cursor-pointer flex items-center justify-center hover:bg-greyscale-2 duration-150 ease-in-out'
            >
              <span className='plabs-title-medium-14 text-greyscale-9'>
                {table.getState().pagination.pageIndex + 1 - 2}
              </span>
            </div>
          )}

          {/* 1 page before */}
          {table.getState().pagination.pageIndex + 1 - 1 > 0 && (
            <div
              onClick={() => {
                table.setPageIndex(table.getState().pagination.pageIndex - 1)
                handleGoToPage(table.getState().pagination.pageIndex - 1)
              }}
              className='rounded-lg bg-white w-8 px-1.5 h-[34px] hover:cursor-pointer flex items-center justify-center hover:bg-greyscale-2 duration-150 ease-in-out'
            >
              <span className='plabs-title-medium-14 text-greyscale-9'>
                {table.getState().pagination.pageIndex + 1 - 1}
              </span>
            </div>
          )}

          {/* Current page */}
          <div className='w-8 px-1.5 h-[34px] rounded-lg cursor-pointer flex items-center justify-center bg-brand-2 text-brand'>
            <span className=' plabs-title-medium-14'>{table.getState().pagination.pageIndex + 1}</span>
          </div>

          {/* 1 page after */}
          {table.getState().pagination.pageIndex + 1 + 1 <= table?.getPageCount() && (
            <div
              onClick={() => {
                table.setPageIndex(table.getState().pagination.pageIndex + 1)
                handleGoToPage(table.getState().pagination.pageIndex + 1)
              }}
              className='rounded-lg bg-white w-8 px-1.5 h-[34px] hover:cursor-pointer flex items-center justify-center hover:bg-greyscale-2 duration-150 ease-in-out'
            >
              <span className='plabs-title-medium-14 text-greyscale-9'>
                {table.getState().pagination.pageIndex + 1 + 1}
              </span>
            </div>
          )}

          {/* 2 page after */}
          {table.getState().pagination.pageIndex + 1 + 2 <= table?.getPageCount() && (
            <div
              onClick={() => {
                table.setPageIndex(table.getState().pagination.pageIndex + 2)
                handleGoToPage(table.getState().pagination.pageIndex + 2)
              }}
              className='rounded-lg bg-white w-8 px-1.5 h-[34px] hover:cursor-pointer flex items-center justify-center hover:bg-greyscale-2 duration-150 ease-in-out'
            >
              <span className='plabs-title-medium-14 text-greyscale-9'>
                {table.getState().pagination.pageIndex + 1 + 2}
              </span>
            </div>
          )}

          {/* Icon for more page */}
          {table.getState().pagination.pageIndex + 1 + 2 < table?.getPageCount() - 1 && (
            <div className='rounded-lg bg-white w-6 px-1.5 h-[34px] hover:cursor-pointer flex items-center justify-center'>
              <Icons.Ellipsis />
            </div>
          )}

          {/* Last page */}
          {table.getState().pagination.pageIndex + 1 + 2 < table?.getPageCount() && (
            <>
              <div
                onClick={handleLastPage}
                className='rounded-lg bg-white w-8 px-1.5 h-[34px] hover:cursor-pointer flex items-center justify-center hover:bg-greyscale-2 duration-150 ease-in-out'
              >
                <span className='plabs-title-medium-14 text-greyscale-9'>{table?.getPageCount()}</span>
              </div>
            </>
          )}

          {/* Next Button */}
          <button
            className={`disabled:border-neutral-60 rounded px-1.5 h-8 hover:bg-greyscale-2 duration-150 ease-in-out text-greyscale-9 ${
              !table.getCanNextPage() && 'cursor-not-allowed text-greyscale-7'
            }`}
            onClick={handleNextPage}
            disabled={!table.getCanNextPage()}
          >
            <Icons.ArrowRight className='w-4 h-4' />
          </button>
        </div>
      </div>
    </div>
  )
}
