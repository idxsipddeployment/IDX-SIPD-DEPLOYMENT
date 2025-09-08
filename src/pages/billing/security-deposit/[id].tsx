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

const DUMMY_SECURITY_DEPOSIT_DETAIL = {
  id: 1,
  status: 'Fully Paid',
  licenseeName: 'PT Bank Central Asia TBK',
  licenseeDomicile: 'Local',
  currentBalance: 'IDR 300.000.000',
  outstandingAmount: 'IDR 420.321.313',
  requiredBalance: 'IDR 720.321.313',
  depositDate: '10 August 2024',
  depositTime: '12:40:28',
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

const SecurityDepositDetailPage = () => {
  const router = useRouter()
  const { id } = router.query
  const [isEdit, setIsEdit] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const form = useForm({
    defaultValues: {
      licensee_name: DUMMY_SECURITY_DEPOSIT_DETAIL.licenseeName,
      licensee_domicile: DUMMY_SECURITY_DEPOSIT_DETAIL.licenseeDomicile,
      current_balance: DUMMY_SECURITY_DEPOSIT_DETAIL.currentBalance,
      outstanding_amount: DUMMY_SECURITY_DEPOSIT_DETAIL.outstandingAmount,
      required_balance: DUMMY_SECURITY_DEPOSIT_DETAIL.requiredBalance,
      deposit_date: DUMMY_SECURITY_DEPOSIT_DETAIL.depositDate,
      deposit_time: DUMMY_SECURITY_DEPOSIT_DETAIL.depositTime,
    },
  })

  const handleEditSecurityDeposit = () => {
    setIsEdit(true)
  }

  const handleCancelEdit = () => {
    setIsEdit(false)
    // Reset form to initial values
    form.reset({
      licensee_name: DUMMY_SECURITY_DEPOSIT_DETAIL.licenseeName,
      licensee_domicile: DUMMY_SECURITY_DEPOSIT_DETAIL.licenseeDomicile,
      current_balance: DUMMY_SECURITY_DEPOSIT_DETAIL.currentBalance,
      outstanding_amount: DUMMY_SECURITY_DEPOSIT_DETAIL.outstandingAmount,
      required_balance: DUMMY_SECURITY_DEPOSIT_DETAIL.requiredBalance,
      deposit_date: DUMMY_SECURITY_DEPOSIT_DETAIL.depositDate,
      deposit_time: DUMMY_SECURITY_DEPOSIT_DETAIL.depositTime,
    })
  }

  const handleUpdateDeposit = () => {
    console.log('Update security deposit')
  }

  const handleSaveSecurityDeposit = async (data: any) => {
    setIsSubmitting(true)
    try {
      console.log('Save security deposit:', data)
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))
      setIsEdit(false)
    } catch (error) {
      console.error('Error saving security deposit:', error)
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
      case 'Fully Paid':
        return `badge badge-green`
      case 'Partially Paid':
        return `badge badge-yellow`
      case 'Unpaid':
        return `badge badge-red`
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
            onClick={handleEditSecurityDeposit}
          >
            Edit Security Deposit
          </Button>
        </>
      ) : (
        <>
          <Button className='btn-outline-greyscale btn-sm' onClick={handleCancelEdit} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button
            className='btn-brand btn-sm'
            onClick={() => form.handleSubmit(handleSaveSecurityDeposit)()}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Saving...' : 'Save'}
          </Button>
        </>
      )}
    </div>
  )

  return (
    <div className='flex flex-col gap-6'>
      {/* Security Deposit Details */}
      <DetailCard
        title='Security Deposit Details'
        icon={<Icons.BillingIcon className='text-brand size-5' />}
        badge={
          <span className={getStatusBadge(DUMMY_SECURITY_DEPOSIT_DETAIL.status)}>
            {DUMMY_SECURITY_DEPOSIT_DETAIL.status}
          </span>
        }
        actionButtons={actionButtons}
      >
        <Form
          onSave={handleSaveSecurityDeposit}
          form={form}
          type='flex'
          disabled={!isEdit}
          isLoading={false}
          isSubmitting={isSubmitting}
        >
          <FormAccordion title='Security Deposit Information'>
            <div className='flex flex-col gap-4'>
              {/* Licensee Name */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Name of the licensee company'>Licensee Name</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='licensee_name' disabled={!isEdit} className={`w-full`} />
                </div>
              </div>

              {/* Licensee Domicile */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Company domicile location'>Licensee Domicile</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='licensee_domicile' disabled={!isEdit} className={`w-full`} />
                </div>
              </div>

              {/* Current Balance */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Current security deposit balance'>Current Balance</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='current_balance' disabled={!isEdit} className={`w-full`} />
                </div>
              </div>

              {/* Outstanding Amount */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Outstanding amount to be paid'>Outstanding Amount</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='outstanding_amount' disabled={!isEdit} className={`w-full`} />
                </div>
              </div>

              {/* Required Balance */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Total required security deposit balance'>Required Balance</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='required_balance' disabled={!isEdit} className={`w-full`} />
                </div>
              </div>

              {/* Deposit Date */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Date and time of deposit'>Deposit Date</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  :
                  <div className='flex items-center gap-2 w-full'>
                    <Form.Calendar
                      name='deposit_date'
                      placeholder='Select Date'
                      className='flex-1'
                      disabled={!isEdit}
                    />
                    <Form.Time name='deposit_time' placeholder='Select Time' className='flex-1' disabled={!isEdit} />
                  </div>
                </div>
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
                  onClick={() => form.handleSubmit(handleSaveSecurityDeposit)()}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Saving...' : 'Save Data'}
                </Button>
              </div>
            )}
          </FormAccordion>
        </Form>
      </DetailCard>

      {/* Security Deposit Log */}
      <TableCard
        title='Security Deposit Log'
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

SecurityDepositDetailPage.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default SecurityDepositDetailPage
