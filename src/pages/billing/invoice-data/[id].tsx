import { useState, useMemo } from 'react'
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

const DUMMY_INVOICE_DETAIL = {
  id: 1,
  status: 'Not Matched',
  licenseeName: 'PT Bank Central Asia TBK',
  billingPeriod: 'April',
  year: '2025',
  inputDate: '09 August 2024',
  inputTime: '12:40:28',
  items: [
    {
      no: 1,
      product: 'IDX ITCH Total View',
      type: 'Subscription Billing',
      usageStartDate: '01 April 2025',
      usageEndDate: '30 June 2025',
      price: 'IDR 3.000.000',
      quantity: 2,
      totalPrice: 'IDR 6.000.000',
    },
    {
      no: 2,
      product: 'IDX ITCH Total View UoC',
      type: 'UoC Report Billing',
      usageStartDate: '01 February 2025',
      usageEndDate: '28 February 2025',
      price: 'IDR 3.000.000',
      quantity: 10,
      totalPrice: 'IDR 30.000.000',
    },
  ],
  subtotal: 'IDR 36.000.000',
  ppn: 'IDR 3.600.000',
  total: 'IDR 39.600.000',
}

const DUMMY_LOG_DATA = [
  {
    id: 1,
    users: 'Ely Natalia',
    log: 'Create Invoice',
    userLevel: '-',
    date: '24 April 2025',
    time: '12:40:28',
  },
  {
    id: 2,
    users: 'Dimas Adhikoro',
    log: 'Update Invoice',
    userLevel: '1',
    date: '24 April 2025',
    time: '12:45:15',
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

const Page = () => {
  const router = useRouter()
  const { id, status } = router.query
  const [isEdit, setIsEdit] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const form = useForm({
    defaultValues: {
      licensee_name: DUMMY_INVOICE_DETAIL.licenseeName,
      billing_period: DUMMY_INVOICE_DETAIL.billingPeriod,
      year: DUMMY_INVOICE_DETAIL.year,
      input_date: DUMMY_INVOICE_DETAIL.inputDate,
      input_time: DUMMY_INVOICE_DETAIL.inputTime,
    },
  })

  const handleEditInvoice = () => {
    setIsEdit(true)
  }

  const handleCancelEdit = () => {
    setIsEdit(false)
    // Reset form to initial values
    form.reset({
      licensee_name: DUMMY_INVOICE_DETAIL.licenseeName,
      billing_period: DUMMY_INVOICE_DETAIL.billingPeriod,
      year: DUMMY_INVOICE_DETAIL.year,
      input_date: DUMMY_INVOICE_DETAIL.inputDate,
      input_time: DUMMY_INVOICE_DETAIL.inputTime,
    })
  }

  const handleUpdateToFinance = () => {
    console.log('Update invoice to finance')
  }

  const handleSaveInvoice = async (data: any) => {
    setIsSubmitting(true)
    try {
      console.log('Save invoice:', data)
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))
      setIsEdit(false)
    } catch (error) {
      console.error('Error saving invoice:', error)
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
      case 'Not Matched':
        return `badge badge-red`
      case 'Matched':
        return `badge badge-green`
      case 'Under Review':
        return `badge badge-yellow`
      case 'Waiting Update':
        return `badge badge-orange`
      default:
        return `badge badge-default`
    }
  }

  const actionButtons = (
    <div className='flex items-center gap-2'>
      {!isEdit ? (
        <>
          <Button
            className='btn-outline-greyscale btn-sm'
            icon={<Icons.Edit className='w-4 h-4' />}
            iconPosition='left'
            onClick={handleEditInvoice}
          >
            Edit Invoice
          </Button>
          <Button className='btn-brand btn-sm' onClick={handleUpdateToFinance}>
            Update Invoice to Finance
          </Button>
        </>
      ) : (
        <>
          <Button className='btn-outline-greyscale btn-sm' onClick={handleCancelEdit} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button
            className='btn-brand btn-sm'
            onClick={() => form.handleSubmit(handleSaveInvoice)()}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Saving...' : 'Save'}
          </Button>
        </>
      )}
    </div>
  )

  console.log(status, 'status')

  return (
    <div className='flex flex-col gap-6'>
      {/* Invoice Details */}
      <DetailCard
        title='Invoice Details'
        icon={<Icons.BillingIcon className='text-brand size-5' />}
        badge={
          <span className={getStatusBadge(status === 'matched' ? 'Matched' : 'Not Matched')}>
            {status === 'matched' ? 'Matched' : 'Not Matched'}
          </span>
        }
        actionButtons={actionButtons}
      >
        <Form
          onSave={handleSaveInvoice}
          form={form}
          type='flex'
          disabled={!isEdit}
          isLoading={false}
          isSubmitting={isSubmitting}
        >
          <FormAccordion title='Invoice Information'>
            <div className='flex flex-col gap-4'>
              {/* Licensee Name */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Name of the licensee company'>Licensee Name</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='licensee_name' disabled={!isEdit} className={`w-full`} />
                </div>
              </div>

              {/* Billing Period */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Billing period and year'>Billing Period</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  :
                  <div className='flex items-center gap-2 w-full'>
                    <Form.Input name='billing_period' disabled={!isEdit} className={`flex-1`} />
                    <Form.Input name='year' disabled={!isEdit} className={`flex-1`} />
                  </div>
                </div>
              </div>

              {/* Input Date */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Date and time of input'>Input Date</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  :
                  <div className='flex items-center gap-2 w-full'>
                    <Form.Calendar name='input_date' placeholder='Select Date' className='flex-1' disabled={!isEdit} />
                    <Form.Time name='input_time' placeholder='Select Time' className='flex-1' disabled={!isEdit} />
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
                      <th className='border border-greyscale-3 p-3 text-left plabs-body-medium-14'>Product</th>
                      <th className='border border-greyscale-3 p-3 text-left plabs-body-medium-14'>Type</th>
                      <th className='border border-greyscale-3 p-3 text-left plabs-body-medium-14'>Usage Start Date</th>
                      <th className='border border-greyscale-3 p-3 text-left plabs-body-medium-14'>Usage End Date</th>
                      <th className='border border-greyscale-3 p-3 text-right plabs-body-medium-14'>Price</th>
                      <th className='border border-greyscale-3 p-3 text-center plabs-body-medium-14'>Quantity</th>
                      <th className='border border-greyscale-3 p-3 text-right plabs-body-medium-14'>Total Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {DUMMY_INVOICE_DETAIL.items.map((item) => (
                      <tr key={item.no}>
                        <td className='border border-greyscale-3 p-3 plabs-body-regular-14'>{item.no}</td>
                        <td className='border border-greyscale-3 p-3 plabs-body-regular-14'>{item.product}</td>
                        <td className='border border-greyscale-3 p-3 plabs-body-regular-14'>{item.type}</td>
                        <td className='border border-greyscale-3 p-3 plabs-body-regular-14'>{item.usageStartDate}</td>
                        <td className='border border-greyscale-3 p-3 plabs-body-regular-14'>{item.usageEndDate}</td>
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
                      <td colSpan={7} className='border border-greyscale-3 p-3 text-right plabs-body-medium-14'>
                        Subtotal
                      </td>
                      <td className='border border-greyscale-3 p-3 text-right plabs-body-medium-14'>
                        {DUMMY_INVOICE_DETAIL.subtotal}
                      </td>
                    </tr>
                    <tr>
                      <td colSpan={7} className='border border-greyscale-3 p-3 text-right plabs-body-regular-14'>
                        Ppn
                      </td>
                      <td className='border border-greyscale-3 p-3 text-right plabs-body-regular-14'>
                        {DUMMY_INVOICE_DETAIL.ppn}
                      </td>
                    </tr>
                    <tr className='bg-greyscale-1'>
                      <td colSpan={7} className='border border-greyscale-3 p-3 text-right plabs-body-medium-14'>
                        Total
                      </td>
                      <td className='border border-greyscale-3 p-3 text-right plabs-body-medium-14'>
                        {DUMMY_INVOICE_DETAIL.total}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Action Buttons - Following distributionMethodForm pattern */}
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
                  onClick={() => form.handleSubmit(handleSaveInvoice)()}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Saving...' : 'Save Data'}
                </Button>
              </div>
            )}
            {!isEdit && (
              <div className='flex items-center justify-center gap-3 mt-6'>
                <Button className='btn-brand btn-lg px-8' onClick={handleUpdateToFinance}>
                  Update Invoice to Finance
                </Button>
              </div>
            )}
          </FormAccordion>
        </Form>
      </DetailCard>

      {/* Invoice Log */}
      <TableCard
        title='Invoice Log'
        icon={<Icons.BillingIcon className='w-6 h-6 text-brand' />}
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

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
