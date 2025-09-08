import { useMemo, useState } from 'react'
import { useRouter } from 'next/router'
import Dashboard from '@/components/ui/layout/dashboard'
import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import { Button } from '@/components/ui/button/button'
import TableCard from '@/components/ui/table/tableCard'
import { ColumnDef } from '@tanstack/react-table'
import Cell from '@/components/ui/table/cells'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import { useForm } from 'react-hook-form'
import Form from '@/components/ui/form'

const DUMMY_PAYMENT_DETAIL = {
  id: 1,
  status: 'Paid',
  periodCycle: 'April',
  year: '2025',
  licenseeCode: 'VL 0234',
  subscriptionDate: '09 August 2024',
  subscriptionTime: '12:40:28',
  paymentDate: '10 August 2024',
  paymentTime: '12:40:28',
  items: [
    {
      no: 1,
      productClassification: 'IDX Market Data',
      product: 'IDX Equity EoD',
      type: 'License Billing',
      price: 'IDR 3.000.000',
      quantity: 1,
      totalPrice: 'IDR 3.000.000',
    },
    {
      no: 2,
      productClassification: 'IDX Market Data',
      product: 'IDX Equity EoD UoC',
      type: 'UoC Report Billing',
      price: 'IDR 3.000.000',
      quantity: 10,
      totalPrice: 'IDR 30.000.000',
    },
  ],
  subtotal: 'IDR 33.000.000',
  ppn: 'IDR 3.300.000',
  total: 'IDR 36.300.000',
}

const DUMMY_LOG_DATA = [
  {
    id: 1,
    users: 'Ely Natalia',
    log: 'Subscribe New Product',
    userLevel: '-',
    date: '09 August 2024',
    time: '12:40:28',
  },
  {
    id: 2,
    users: 'Dimas Adhikoro',
    log: 'Approve Document',
    userLevel: '1',
    date: '09 August 2024',
    time: '12:40:28',
  },
  {
    id: 3,
    users: 'Henry Karli',
    log: 'Download Billing',
    userLevel: '-',
    date: '09 August 2024',
    time: '12:40:28',
  },
  {
    id: 4,
    users: 'Dimas Adhikoro',
    log: 'Approve Billing',
    userLevel: '1',
    date: '09 August 2024',
    time: '12:40:28',
  },
]

interface LogData {
  id: number
  users: string
  log: string
  userLevel: string
  date: string
  time: string
}

const PaymentDetailPage = () => {
  const router = useRouter()
  const { id } = router.query
  const [isEdit, setIsEdit] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const form = useForm({
    defaultValues: {
      period_cycle: DUMMY_PAYMENT_DETAIL.periodCycle,
      year: DUMMY_PAYMENT_DETAIL.year,
      licensee_code: DUMMY_PAYMENT_DETAIL.licenseeCode,
      subscription_date: DUMMY_PAYMENT_DETAIL.subscriptionDate,
      subscription_time: DUMMY_PAYMENT_DETAIL.subscriptionTime,
      payment_date: DUMMY_PAYMENT_DETAIL.paymentDate,
      payment_time: DUMMY_PAYMENT_DETAIL.paymentTime,
    },
  })

  const handleCancelEdit = () => {
    setIsEdit(false)
    // Reset form to initial values
    form.reset({
      period_cycle: DUMMY_PAYMENT_DETAIL.periodCycle,
      year: DUMMY_PAYMENT_DETAIL.year,
      licensee_code: DUMMY_PAYMENT_DETAIL.licenseeCode,
      subscription_date: DUMMY_PAYMENT_DETAIL.subscriptionDate,
      subscription_time: DUMMY_PAYMENT_DETAIL.subscriptionTime,
      payment_date: DUMMY_PAYMENT_DETAIL.paymentDate,
      payment_time: DUMMY_PAYMENT_DETAIL.paymentTime,
    })
  }

  const handleSavePayment = async (data: any) => {
    setIsSubmitting(true)
    try {
      console.log('Save payment:', data)
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))
      setIsEdit(false)
    } catch (error) {
      console.error('Error saving payment:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  // Log table columns
  const logColumns = useMemo<ColumnDef<LogData>[]>(
    () => [
      {
        accessorKey: 'id',
        header: 'No.',
        cell: ({ row }) => <Cell.Text value={row.original.id} />,
        enableSorting: false,
        size: 60,
      },
      {
        accessorKey: 'users',
        header: 'Users',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 150,
      },
      {
        accessorKey: 'log',
        header: 'Log',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 200,
      },
      {
        accessorKey: 'userLevel',
        header: 'User Level',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 100,
      },
      {
        accessorKey: 'date',
        header: 'Date',
        cell: ({ row }) => (
          <div className='flex flex-col'>
            <Cell.Text value={row.original.date} />
            <Cell.Text value={row.original.time} className='text-xs text-gray-500' />
          </div>
        ),
        enableSorting: true,
        size: 150,
      },
    ],
    [],
  )

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Paid':
        return `badge badge-green`
      case 'Unpaid':
        return `badge badge-red`
      case 'Partial':
        return `badge badge-yellow`
      default:
        return `badge badge-default`
    }
  }

  return (
    <div className='flex flex-col gap-6'>
      {/* Payment Details */}
      <DetailCard
        title='Invoice Details'
        icon={<Icons.ContractIcon className='text-brand size-5' />}
        badge={<span className={getStatusBadge(DUMMY_PAYMENT_DETAIL.status)}>{DUMMY_PAYMENT_DETAIL.status}</span>}
      >
        <Form
          onSave={handleSavePayment}
          form={form}
          type='flex'
          disabled={!isEdit}
          isLoading={false}
          isSubmitting={isSubmitting}
        >
          <FormAccordion title='Invoice Information'>
            <div className='flex flex-col gap-4'>
              {/* Period Cycle */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Billing period cycle'>Period Cycle</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  :
                  <div className='flex items-center gap-2 w-full'>
                    <Form.Input name='period_cycle' disabled={!isEdit} className={`flex-1`} />
                    <Form.Input name='year' disabled={!isEdit} className={`flex-1`} />
                  </div>
                </div>
              </div>

              {/* Licensee Code */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Unique code for the licensee'>Licensee Code</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='licensee_code' disabled={!isEdit} className={`w-full`} />
                </div>
              </div>

              {/* Billing Code */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Unique code for billing'>Billing Code</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='billing_code' value='BL0234' disabled={!isEdit} className={`w-full`} />
                </div>
              </div>

              {/* Subscription Date */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Date and time of subscription'>Subscription Date</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  :
                  <div className='flex items-center gap-2 w-full'>
                    <Form.Calendar
                      name='subscription_date'
                      placeholder='Select Date'
                      className='flex-1'
                      disabled={!isEdit}
                    />
                    <Form.Time
                      name='subscription_time'
                      placeholder='Select Time'
                      className='flex-1'
                      disabled={!isEdit}
                    />
                  </div>
                </div>
              </div>

              {/* Payment Date */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Date and time of payment'>Payment Date</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  :
                  <div className='flex items-center gap-2 w-full'>
                    <Form.Calendar
                      name='payment_date'
                      placeholder='Select Date'
                      className='flex-1'
                      disabled={!isEdit}
                    />
                    <Form.Time name='payment_time' placeholder='Select Time' className='flex-1' disabled={!isEdit} />
                  </div>
                </div>
              </div>
            </div>

            {/* Product Table */}
            <div className='mt-6'>
              <div className='overflow-x-auto'>
                <table className='w-full border-collapse border border-greyscale-3'>
                  <thead>
                    <tr className='bg-greyscale-1'>
                      <th className='border border-greyscale-3 p-3 text-left plabs-body-medium-14'>No.</th>
                      <th className='border border-greyscale-3 p-3 text-left plabs-body-medium-14'>
                        Product Classification
                      </th>
                      <th className='border border-greyscale-3 p-3 text-left plabs-body-medium-14'>Product</th>
                      <th className='border border-greyscale-3 p-3 text-left plabs-body-medium-14'>Type</th>
                      <th className='border border-greyscale-3 p-3 text-right plabs-body-medium-14'>Price</th>
                      <th className='border border-greyscale-3 p-3 text-center plabs-body-medium-14'>Quantity</th>
                      <th className='border border-greyscale-3 p-3 text-right plabs-body-medium-14'>Total Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {DUMMY_PAYMENT_DETAIL.items.map((item) => (
                      <tr key={item.no}>
                        <td className='border border-greyscale-3 p-3 plabs-body-regular-14'>{item.no}</td>
                        <td className='border border-greyscale-3 p-3 plabs-body-regular-14'>
                          {item.productClassification}
                        </td>
                        <td className='border border-greyscale-3 p-3 plabs-body-regular-14'>{item.product}</td>
                        <td className='border border-greyscale-3 p-3 plabs-body-regular-14'>{item.type}</td>
                        <td className='border border-greyscale-3 p-3 text-right plabs-body-regular-14'>{item.price}</td>
                        <td className='border border-greyscale-3 p-3 text-center plabs-body-regular-14'>
                          {item.quantity}
                        </td>
                        <td className='border border-greyscale-3 p-3 text-right plabs-body-regular-14'>
                          {item.totalPrice}
                        </td>
                      </tr>
                    ))}
                    <tr className='bg-greyscale-1'>
                      <td colSpan={6} className='border border-greyscale-3 p-3 text-right plabs-body-medium-14'>
                        Subtotal
                      </td>
                      <td className='border border-greyscale-3 p-3 text-right plabs-body-medium-14'>
                        {DUMMY_PAYMENT_DETAIL.subtotal}
                      </td>
                    </tr>
                    <tr>
                      <td colSpan={6} className='border border-greyscale-3 p-3 text-right plabs-body-regular-14'>
                        Ppn
                      </td>
                      <td className='border border-greyscale-3 p-3 text-right plabs-body-regular-14'>
                        {DUMMY_PAYMENT_DETAIL.ppn}
                      </td>
                    </tr>
                    <tr className='bg-greyscale-1'>
                      <td colSpan={6} className='border border-greyscale-3 p-3 text-right plabs-body-medium-14'>
                        Total
                      </td>
                      <td className='border border-greyscale-3 p-3 text-right plabs-body-medium-14'>
                        {DUMMY_PAYMENT_DETAIL.total}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Action Buttons */}
            {isEdit && (
              <div className='flex items-center justify-center gap-3 mt-6'>
                <Button
                  className='w-full max-w-64 btn-outline-brand btn-sm'
                  type='button'
                  onClick={handleCancelEdit}
                  disabled={isSubmitting}
                >
                  Cancel
                </Button>
                <Button
                  className='w-full max-w-64 btn-brand btn-sm'
                  type='submit'
                  onClick={() => form.handleSubmit(handleSavePayment)()}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Saving...' : 'Save Data'}
                </Button>
              </div>
            )}
          </FormAccordion>
        </Form>
      </DetailCard>

      {/* Invoice Log */}
      <TableCard
        title='Invoice Log'
        icon={<Icons.ContractIcon className='w-6 h-6 text-brand' />}
        columns={logColumns}
        data={{ data: DUMMY_LOG_DATA }}
        isLoading={false}
        isServerSide={false}
        canExport={false}
        canImport={false}
        canFilter={false}
        canSearch={false}
      />
    </div>
  )
}

PaymentDetailPage.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default PaymentDetailPage
