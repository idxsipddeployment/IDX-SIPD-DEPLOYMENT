import Form from '@/components/ui/form'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import { useMemo } from 'react'
import DataTable from '@/components/ui/table/dataTable'
import { ColumnDef } from '@tanstack/react-table'
import Cell from '@/components/ui/table/cells'
import { FormPassive, FormPassiveItem } from '@/components/ui/form/passive'

const ProductFeeForm = ({ form }: { form: any }) => {
  // Table columns and data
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
        accessorKey: 'index_classification',
        header: 'Index Classification',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 200,
      },
      {
        accessorKey: 'licensee_domicile',
        header: 'Licensee Domicile',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 200,
      },
    ],
    [],
  )

  const tableData = [
    { id: 1, index_classification: 'ETF', licensee_domicile: 'Both (Foreign & Local)' },
    { id: 2, index_classification: 'RD', licensee_domicile: 'Both (Foreign & Local)' },
  ]

  return (
    <FormAccordion title='Product Fee'>
      <div className='flex flex-col gap-4'>
        <Form.Switch name='active_fund' label='Active Fund' tooltip='Enable or disable active fund' />
        {form.watch('active_fund') && (
          <FormPassive label=''>
            <div className='flex gap-4 col-span-2 2xl:col-span-3'>
              <FormPassiveItem className='flex-1 flex items-center justify-between'>
                <div>IDR</div>
                <div>3.000.000</div>
              </FormPassiveItem>
              <FormPassiveItem className='flex-1 flex items-center justify-between'>
                <div>USD</div>
                <div>1500</div>
              </FormPassiveItem>
            </div>
          </FormPassive>
        )}
        <Form.Switch name='passive_fund' label='Passive Fund' tooltip='Enable or disable passive fund' />
        {form.watch('passive_fund') && (
          <div className='mt-4'>
            <DataTable
              dataQuery={{ data: tableData }}
              columns={columns}
              isLoading={false}
              isServerSide={false}
              withPagination={true}
            />
          </div>
        )}
      </div>
    </FormAccordion>
  )
}

export default ProductFeeForm
