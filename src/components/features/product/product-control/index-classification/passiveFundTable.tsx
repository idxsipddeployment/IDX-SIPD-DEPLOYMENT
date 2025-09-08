import FormAccordion from '@/components/ui/accordion/formAccordion'
import { Button } from '@/components/ui/button/button'
import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import TableSearch from '@/components/ui/table/core/tableSearch'
import DataTable from '@/components/ui/table/dataTable'
import { ColumnDef } from '@tanstack/react-table'
import Link from 'next/link'
import { useMemo } from 'react'

const PassiveFundTable = () => {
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
        accessorKey: 'indexClassification',
        header: 'Index Classification',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: false,
        size: 500,
      },
      {
        accessorKey: 'licenseeDomicile',
        header: 'Licensee Domicile',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: false,
        size: 100,
      },
      {
        id: 'action',
        header: 'Action',
        cell: ({ row }) => (
          <Link
            href={`/product/product-control/index-classification/${row.original.id}`}
            className='w-min hover:bg-gray-100 rounded'
          >
            <Icons.InfoIcon className='text-gray-500 size-5' />
          </Link>
        ),
        enableSorting: false,
        size: 80,
      },
    ],
    [],
  )

  return (
    <FormAccordion title='Passive Fund'>
      <div className='flex flex-col gap-6'>
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-4'>
            <TableSearch placeholder='Search Index Classification' />
            <Button className='btn-outline-greyscale btn-sm' iconPosition='left' onClick={() => {}} icon='filter'>
              Filter
            </Button>
          </div>
        </div>
        <DataTable
          dataQuery={{ data: DUMMY_PASSIVE_FUND_DATA }}
          columns={columns}
          isLoading={false}
          isServerSide={false}
        />
      </div>
    </FormAccordion>
  )
}

export default PassiveFundTable

const DUMMY_PASSIVE_FUND_DATA = [
  {
    id: 1,
    indexClassification: 'ETF',
    licenseeDomicile: 'Both (Foreign & Local)',
  },
  {
    id: 2,
    indexClassification: 'RD',
    licenseeDomicile: 'Both (Foreign & Local)',
  },
]
