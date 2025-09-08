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
    productName: 'ESG Sector Leaders IDX KEHATI ETF',
    indexClassification: 'ETF',
    aum: 'IDR 12.000.000.000',
    tier: 1,
    bps: '1,5',
    price: 'IDR 18.000.000',
    totalPrice: 'IDR 18.000.000',
  },
  {
    id: 2,
    productName: 'ESG Sector Leaders IDX KEHATI RD',
    indexClassification: 'RD',
    aum: 'IDR 12.000.000.000',
    tier: 1,
    bps: '1,5',
    price: 'IDR 8.000.000',
    totalPrice: 'IDR 12.500.000',
  },
]

const SUMMARY_DATA = {
  subtotal: 'IDR 30.500.000',
  ppn: 'IDR 3.050.000',
  total: 'IDR 33.550.000',
}
const SHOW_SUMMARY_ROWS = true

const AumForm = ({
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
        accessorKey: 'productName',
        header: 'Product Name',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
      },
      {
        accessorKey: 'indexClassification',
        header: 'Index Classification',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
      },
      {
        accessorKey: 'aum',
        header: 'Assets Under Management',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
      },
      {
        accessorKey: 'tier',
        header: 'Tier',
        cell: (info) => <Cell.Text value={info.getValue() as number} />,
      },
      {
        accessorKey: 'bps',
        header: 'bps',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
      },
      {
        accessorKey: 'price',
        header: 'Price',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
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
      <Info
        title='Licensee have an outstanding AUM'
        description="You can't edit the asset under management."
        type='danger'
      />
      <FormAccordion title='AUM Information'>
        <div className='flex flex-col gap-4'>
          <Form.Input
            name='licensee_name'
            label='Licensee Name'
            placeholder='Enter Licensee Name'
            tooltip='Name of the licensee'
          />
          <Form.Select
            name='report_type'
            label='Report Type'
            placeholder='Choose Report Type'
            options={[
              { label: 'Monthly', value: 'monthly' },
              { label: 'Quarterly', value: 'quarterly' },
              { label: 'Yearly', value: 'yearly' },
            ]}
            tooltip='Type of AUM report'
          />
          <Form.Calendar
            name='report_date'
            label='Report Date'
            placeholder='Select Report Date'
            tooltip='Date of the AUM report'
          />
          <Form.Currency
            name='aum_amount'
            label='AUM Amount'
            placeholder='Enter AUM Amount'
            currency='IDR'
            tooltip='Assets Under Management amount'
          />
          <Form.Input name='notes' label='Notes' placeholder='Enter Notes' tooltip='Additional notes for the report' />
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

export default AumForm
