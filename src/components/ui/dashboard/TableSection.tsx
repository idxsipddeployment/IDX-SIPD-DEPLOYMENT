import { ReactNode, useMemo, useRef, useState } from 'react'
import { ColumnDef } from '@tanstack/react-table'
import { useRouter } from 'next/router'
import CardBorder from '@/components/ui/card/cardBorder'
import { Button } from '@/components/ui/button/button'
import { Icons } from '@/components/ui/icons'
import DataTable from '@/components/ui/table/dataTable'
import Cell from '@/components/ui/table/cells'
import { useTableRowsSelection } from '@/hooks/useTableRowsSelection'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/form/select'
import TableSearch from '@/components/ui/table/core/tableSearch'
import ImportDialog from '@/components/ui/dialog/importDialog'
import ExportDialog from '@/components/ui/dialog/exportDialog'

interface TableSectionProps<TData = any> {
  title: string
  subtitle?: string
  icon: ReactNode
  showExport?: boolean
  showSendInvoice?: boolean
  data: any[]
  columns: ColumnDef<TData>[]
  searchPlaceholder?: string
  enableSelection?: boolean
  isLoading?: boolean
  showSearch?: boolean
  showFilters?: boolean
  filterOptions?: { label: string; value: string }[]
  selectedFilter?: string
  onFilterChange?: (value: string) => void
  showAddNew?: boolean
  addNewLabel?: string
  addNewLink?: string
  onAddNew?: () => void
  showImport?: boolean
  onImport?: (file: File) => void
  showAskApproval?: boolean
  onAskApproval?: (selectedIds: number[]) => void
  showView?: boolean
  onView?: () => void
  searchFilterLayout?: 'split' | 'left' // New prop for layout control
}

const TableSection = <TData,>({
  title,
  subtitle,
  icon,
  showExport = true,
  showSendInvoice = false,
  data,
  columns: baseColumns,
  searchPlaceholder = 'Search',
  enableSelection = false,
  isLoading = false,
  showSearch = true,
  showFilters = true,
  filterOptions = [{ label: 'April 2025', value: 'april-2025' }],
  selectedFilter = 'april-2025',
  onFilterChange,
  showAddNew = false,
  addNewLabel = 'Add New',
  addNewLink = '',
  onAddNew,
  showImport = false,
  onImport,
  showAskApproval = false,
  onAskApproval,
  showView = false,
  onView,
  searchFilterLayout = 'split', // Default to original layout
}: TableSectionProps<TData>) => {
  const tableRef = useRef<any>(null)
  const { selectedRows, onRowSelectionChange, onAllRowsSelectionChange, onResetRowsSelection } = useTableRowsSelection()
  const [isImportDialogOpen, setIsImportDialogOpen] = useState(false)
  const [isExportDialogOpen, setIsExportDialogOpen] = useState(false)
  const router = useRouter()

  const columns = useMemo<ColumnDef<TData>[]>(
    () => [
      ...(enableSelection
        ? [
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
          ]
        : []),
      ...baseColumns,
    ],
    [enableSelection, baseColumns, selectedRows, onRowSelectionChange, onAllRowsSelectionChange],
  )

  const tableData = useMemo(
    () => ({
      data: data,
      paginate: {
        total_data: data.length,
        total_page: Math.ceil(data.length / 12),
        current_page: 1,
        per_page: 12,
      },
    }),
    [data],
  )

  const handleImport = (file: File) => {
    if (onImport) {
      onImport(file)
    }
    console.log('Importing file:', file.name)
  }

  const handleExport = (filename: string) => {
    console.log('Exporting file:', filename)
    // Add your export logic here
  }

  const handleAddNewClick = () => {
    if (onAddNew) {
      onAddNew()
    } else if (addNewLink) {
      router.push(addNewLink)
    }
  }

  const handleAskApproval = () => {
    if (onAskApproval && selectedRows.length > 0) {
      const selectedIds = selectedRows.map((row: any) => row.original.id)
      onAskApproval(selectedIds)
    }
  }

  return (
    <>
      <CardBorder className='w-full h-full space-y-6 bg-greyscale-0'>
        <div className='w-full flex items-center justify-between'>
          <div className='flex items-center gap-2'>
            {icon}
            <h2 className='plabs-title-semibold-16 text-greyscale-10'>
              {title}
              {subtitle && <span className='plabs-title-semibold-12 ml-1'>{subtitle}</span>}
            </h2>
          </div>
          <div className='flex items-center gap-3'>
            {enableSelection && selectedRows.length > 0 && (
              <Button
                onClick={() => {
                  if (tableRef.current) {
                    onResetRowsSelection(tableRef.current)
                  }
                }}
                className='btn-outline-greyscale btn-sm'
              >
                Reset Selection ({selectedRows.length})
              </Button>
            )}
            {showAddNew && (
              <Button
                className='btn-red btn-sm'
                icon={<Icons.Plus className='w-4 h-4' />}
                iconPosition='left'
                onClick={handleAddNewClick}
              >
                {addNewLabel}
              </Button>
            )}
            {showImport && (
              <Button
                icon={<Icons.Upload className='w-4 h-4' />}
                className='btn-outline-greyscale btn-sm'
                iconPosition='left'
                onClick={() => setIsImportDialogOpen(true)}
              >
                Import
              </Button>
            )}
            {showExport && (
              <Button
                icon={<Icons.Download className='w-4 h-4' />}
                className='btn-outline-greyscale btn-sm'
                iconPosition='left'
                onClick={() => setIsExportDialogOpen(true)}
              >
                Export
              </Button>
            )}
            {showSendInvoice && <Button className='btn-red btn-sm'>Send Invoice</Button>}
            {showAskApproval && <Button className='btn-red btn-sm'>Ask Approval</Button>}
          </div>
        </div>

        {(showFilters || showSearch) && (
          <div className='flex items-center justify-between'>
            {searchFilterLayout === 'split' ? (
              <>
                <div className='flex items-center gap-3'>
                  {showFilters && (
                    <Select value={selectedFilter} onValueChange={onFilterChange}>
                      <SelectTrigger className='w-[180px] border-greyscale-3'>
                        <SelectValue placeholder='Select period' />
                      </SelectTrigger>
                      <SelectContent>
                        {filterOptions.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                </div>
                {showSearch && <TableSearch placeholder={searchPlaceholder} />}
              </>
            ) : (
              <>
                <div className='flex items-center gap-4'>
                  {showSearch && <TableSearch placeholder={searchPlaceholder} />}
                  {showFilters && (
                    <button className='flex items-center gap-2 px-4 py-2 border border-greyscale-3 rounded-lg hover:bg-greyscale-1'>
                      <Icons.Filter className='size-4 text-greyscale-6' />
                      <span className='plabs-body-medium-14 text-greyscale-8'>Filter</span>
                    </button>
                  )}
                  {showView && (
                    <button
                      className='flex items-center gap-2 px-4 py-2 border border-greyscale-3 rounded-lg hover:bg-greyscale-1'
                      onClick={onView}
                    >
                      <Icons.EyeIcon2 className='size-4 text-greyscale-6' />
                      <span className='plabs-body-medium-14 text-greyscale-8'>View</span>
                    </button>
                  )}
                </div>
                <div></div>
              </>
            )}
          </div>
        )}

        <DataTable dataQuery={tableData} columns={columns} isLoading={isLoading} isServerSide={false} />

        {showSendInvoice && (
          <div className='w-full flex justify-center'>
            <Button className='btn-red px-8 py-2'>Send Invoice</Button>
          </div>
        )}

        {showAskApproval && enableSelection && selectedRows.length > 0 && (
          <div className='w-full flex justify-center'>
            <Button className='btn-red px-8 py-2' onClick={handleAskApproval}>
              Ask Approval
            </Button>
          </div>
        )}
      </CardBorder>

      {/* Import Dialog */}
      <ImportDialog
        isOpen={isImportDialogOpen}
        onClose={() => setIsImportDialogOpen(false)}
        onSubmit={handleImport}
        title='Import Data'
        description='Select your files or drag & drop below'
        acceptedFileTypes='.csv,.xlsx,.xls'
      />

      {/* Export Dialog */}
      <ExportDialog
        isOpen={isExportDialogOpen}
        onClose={() => setIsExportDialogOpen(false)}
        onSubmit={handleExport}
        title={`Export ${title}`}
        defaultFilename='dataExport.xlsx'
      />
    </>
  )
}

export default TableSection
