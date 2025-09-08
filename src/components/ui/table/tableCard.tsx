import CardBorder from '../card/cardBorder'
import { Icons } from '../icons'
import TableSearch from './core/tableSearch'
import DataTable from './dataTable'
import { ColumnDef } from '@tanstack/react-table'
import { UseGetTableResponseType } from '@/interfaces/table'
import { BaseTableResponse } from '@/schemas/shared'
import Import from '../button/import'
import Export from '../button/export'
import { Button } from '../button/button'
import FormAccordion from '../accordion/formAccordion'

interface TableCardProps<TData = any, TValue = any> {
  icon?: any
  title: string
  columns: ColumnDef<TData, TValue>[]
  data?: UseGetTableResponseType<TData> | BaseTableResponse<TData>
  isLoading?: boolean
  isServerSide?: boolean
  withPagination?: boolean
  actionButtons?: any
  bottomButtons?: any
  searchPlaceholder?: string
  canFilter?: boolean
  canSearch?: boolean
  canExport?: boolean
  canImport?: boolean
  sideButtons?: any
  infoComponent?: any
  isAccordion?: boolean
  accordionWithCardBorder?: boolean // New prop to control CardBorder in accordion
}

const TableCard = <TData, TValue>({
  icon,
  title,
  columns,
  data,
  actionButtons,
  bottomButtons,
  isLoading = false,
  isServerSide = false,
  canFilter = true,
  canSearch = true,
  canExport = true,
  canImport = true,
  withPagination = true,
  searchPlaceholder = 'Search',
  sideButtons,
  infoComponent,
  isAccordion = false,
  accordionWithCardBorder = true, // Default to true to maintain current behavior
}: TableCardProps<TData, TValue>) => {
  if (isAccordion) {
    const accordionContent = (
      <div className='w-full h-max space-y-6'>
        {infoComponent}

        {(canSearch || canFilter || actionButtons) && (
          <div className='flex items-center justify-between'>
            <div className='flex items-center gap-4'>
              {canSearch && <TableSearch placeholder={searchPlaceholder} />}
              {canFilter && (
                <Button
                  icon={<Icons.Filter className='w-4 h-4' />}
                  className='btn-outline-greyscale btn-sm'
                  iconPosition='left'
                  onClick={() => {}}
                >
                  Filter
                </Button>
              )}
            </div>
            {actionButtons}
          </div>
        )}

        <DataTable
          dataQuery={data}
          columns={columns}
          isLoading={isLoading}
          isServerSide={isServerSide}
          withPagination={withPagination}
        />

        {bottomButtons && <div className='flex justify-center pt-4'>{bottomButtons}</div>}
      </div>
    )

    const accordionComponent = <FormAccordion title={title}>{accordionContent}</FormAccordion>

    return accordionWithCardBorder ? (
      <CardBorder className='w-full h-max space-y-6 bg-greyscale-0'>
        <div className='w-full flex items-center justify-between'>
          <div className='flex items-center gap-2'>
            {icon}
            <div className='plabs-title-medium-16 text-greyscale-10'>{title}</div>
          </div>
          <div className='flex items-center gap-3'>
            {canImport && <Import />}
            {canExport && <Export />}
          </div>
        </div>
        {accordionComponent}
      </CardBorder>
    ) : (
      accordionComponent
    )
  }
  return (
    <CardBorder className='w-full h-max space-y-6 bg-greyscale-0'>
      <div className='w-full flex items-center justify-between'>
        <div className='flex items-center gap-2'>
          {icon}
          <div className='plabs-title-medium-16 text-greyscale-10'>{title}</div>
        </div>
        <div className='flex items-center gap-3'>
          {actionButtons}
          {canImport && <Import />}
          {canExport && <Export />}
        </div>
      </div>

      {infoComponent && <div>{infoComponent}</div>}

      {(canSearch || canFilter) && (
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-4'>
            {canSearch && <TableSearch placeholder={searchPlaceholder} />}
            {canFilter && (
              <Button
                icon={<Icons.Filter className='w-4 h-4' />}
                className='btn-outline-greyscale btn-sm'
                iconPosition='left'
                onClick={() => {}}
              >
                Filter
              </Button>
            )}
          </div>
          {sideButtons}
        </div>
      )}

      <DataTable
        dataQuery={data}
        columns={columns}
        isLoading={isLoading}
        isServerSide={isServerSide}
        withPagination={withPagination}
      />

      {bottomButtons && <div className='flex justify-center pt-4'>{bottomButtons}</div>}
    </CardBorder>
  )
}

export default TableCard
