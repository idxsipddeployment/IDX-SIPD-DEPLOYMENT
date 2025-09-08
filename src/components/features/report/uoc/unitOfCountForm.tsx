import Form from '@/components/ui/form'
import { useForm } from 'react-hook-form'
import { useEffect, useMemo } from 'react'
import { GLOBAL_PLACEHOLDER } from '@/CONSTANT/PLACEHOLDERS/GLOBAL_PLACEHOLDER'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import DataTable from '@/components/ui/table/dataTable'
import { ColumnDef } from '@tanstack/react-table'
import Cell from '@/components/ui/table/cells'
import Info from '@/components/ui/alert/info'

const PRODUCT_DATA = [
  {
    id: 1,
    productCategory: 'Equity',
    type: 'Type A',
    price: 'IDR 3.000.000',
    quantity: 10,
    totalPrice: 'IDR 30.000.000',
  },
  {
    id: 2,
    productCategory: 'Equity',
    type: 'Type B',
    price: 'IDR 3.000.000',
    quantity: 10,
    totalPrice: 'IDR 30.000.000',
  },
]

const SUMMARY_DATA = {
  subtotal: 'IDR 33.000.000',
  ppn: 'IDR 3.300.000',
  total: 'IDR 36.300.000',
}
const SHOW_SUMMARY_ROWS = true

const UnitOfCountForm = ({
  initialValues,
  isEdit,
  isSubmitting,
  isLoading,
  onCancel,
  onSave,
}: {
  initialValues?: any
  isEdit?: boolean
  isSubmitting?: boolean
  isLoading?: boolean
  onCancel?: () => void
  onSave: (data: any) => void
}) => {
  const form = useForm({
    defaultValues: {
      licenseeName: '',
      marketCategory: '',
      period: '',
      inputDate: '',
    },
  })

  useEffect(() => {
    if (initialValues) {
      form.reset(initialValues)
    }
  }, [initialValues])

  const columns = useMemo<ColumnDef<any>[]>(
    () => [
      {
        accessorKey: 'productCategory',
        header: 'Product Category',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
      },
      {
        accessorKey: 'type',
        header: 'Type',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
      },
      {
        accessorKey: 'price',
        header: 'Price',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
      },
      {
        accessorKey: 'quantity',
        header: 'Quantity',
        cell: (info) => <Cell.Text value={info.getValue() as number} />,
      },
      {
        accessorKey: 'totalPrice',
        header: 'Total Price',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
      },
    ],
    [],
  )

  const canEdit = useMemo(() => {
    if (!initialValues) return true
    return isEdit
  }, [initialValues, isEdit])

  return (
    <Form onSave={onSave} form={form} type='grid' disabled={!canEdit} isLoading={isLoading} isSubmitting={isSubmitting}>
      <Info title='Licensee have an outstanding UoC' description="You can't edit the unit of count." type='danger' />
      <FormAccordion title='Unit of Count Information'>
        <div className='flex flex-col gap-4'>
          <Form.Input
            name='licenseeName'
            label='Licensee Name'
            placeholder='Licensee Name'
            tooltip='Name of the licensee company'
          />
          <Form.Select
            name='marketCategory'
            label='Market Category'
            placeholder='Market Category'
            tooltip='Category of the market (e.g., Equity/Derivate)'
            options={[
              {
                label: 'Equity/Derivate',
                value: 'Equity/Derivate',
              },
            ]}
          />
          <Form.Calendar
            name='period'
            label='Period'
            placeholder='Period'
            mode='range'
            tooltip='Select the reporting period range'
          />
          <Form.Calendar
            name='inputDate'
            label='Input Date'
            placeholder='Input Date'
            tooltip='Date when the data was input'
          />
          <DataTable
            dataQuery={{ data: PRODUCT_DATA }}
            columns={columns}
            isLoading={isLoading}
            isServerSide={false}
            withPagination={false}
            showSummaryRows={SHOW_SUMMARY_ROWS}
            summaryData={SUMMARY_DATA}
          />
        </div>
      </FormAccordion>
      <div className='flex items-center justify-center gap-3 mt-6'>
        {canEdit && (
          <Form.Button className='w-full max-w-64 btn-outline-brand btn-sm' type='button' onClick={onCancel}>
            {GLOBAL_PLACEHOLDER.CANCEL}
          </Form.Button>
        )}
        {((!!initialValues && canEdit) || !initialValues) && (
          <Form.Button
            className='w-full max-w-64 btn-brand btn-sm'
            type='submit'
            onClick={() => form.handleSubmit(onSave)()}
          >
            {GLOBAL_PLACEHOLDER.SAVE_DATA}
          </Form.Button>
        )}
      </div>
    </Form>
  )
}

export default UnitOfCountForm
