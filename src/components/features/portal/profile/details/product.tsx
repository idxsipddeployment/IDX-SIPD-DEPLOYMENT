import { useRouter } from 'next/router'
import { useMemo } from 'react'
import { useForm } from 'react-hook-form'
import CardBorder from '@/components/ui/card/cardBorder'
import { ColumnDef } from '@tanstack/react-table'
import Cell from '@/components/ui/table/cells'
import TableCard from '@/components/ui/table/tableCard'
import { SUBSCRIPTION_RECORDS, PURCHASE_RECORDS, APPROVAL_RECORDS_PROFILE } from '@/CONSTANT/DATA/PROFILE'
import { Icons } from '@/components/ui/icons'
import { Button } from '@/components/ui/button/button'
import Badge from '@/components/ui/badge'
import Form from '@/components/ui/form'

interface SecurityDepositFormData {
  securityDeposit: string
  remainingSecurityDeposit: string
}

export const Product = () => {
  const router = useRouter()

  const securityDepositForm = useForm<SecurityDepositFormData>({
    defaultValues: {
      securityDeposit: 'IDR 7,320,031',
      remainingSecurityDeposit: 'IDR 7,320,031',
    },
  })

  const handleSecurityDepositSubmit = async (data: SecurityDepositFormData) => {
    console.log('Security deposit data:', data)
    // Handle form submission here
  }

  const subscriptionColumns = useMemo<ColumnDef<any, any>[]>(
    () => [
      {
        accessorKey: 'no',
        header: 'No.',
        cell: ({ row }) => <Cell.Text value={`${row.index + 1}.`} />,
      },
      {
        accessorKey: 'licenseeCode',
        header: 'Licensee Code',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'productClassification',
        header: 'Product Classification',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'product',
        header: 'Product',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'connectionType',
        header: 'Connection Type',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'subscriptionConnection',
        header: 'Subscription Connection',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: ({ getValue }) => <Cell.Status value={getValue() as string} />,
      },
      {
        accessorKey: 'subscriptionDate',
        header: 'Subscription Date',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'action',
        header: 'Action',
        cell: ({ row }) => (
          <Button
            onClick={() => router.push(`/portal/profile/subscription/${row.original.id}`)}
            className='p-2 text-greyscale-6 hover:text-greyscale-9'
          >
            <Icons.InfoIcon className='w-4 h-4' />
          </Button>
        ),
      },
    ],
    [router],
  )

  const purchaseColumns = useMemo<ColumnDef<any, any>[]>(
    () => [
      {
        accessorKey: 'no',
        header: 'No.',
        cell: ({ row }) => <Cell.Text value={`${row.index + 1}.`} />,
      },
      {
        accessorKey: 'productName',
        header: 'Product Name',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'productType',
        header: 'Product Type',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'idrPrice',
        header: 'IDR Price',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'usdPrice',
        header: 'USD Price',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'purchaseDate',
        header: 'Purchase Date',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'action',
        header: 'Action',
        cell: ({ row }) => (
          <Button
            onClick={() => router.push(`/portal/profile/purchase/${row.original.id}`)}
            className='p-2 text-greyscale-6 hover:text-greyscale-9'
          >
            <Icons.InfoIcon className='w-4 h-4' />
          </Button>
        ),
      },
    ],
    [router],
  )

  const approvalRecordColumns = useMemo<ColumnDef<any, any>[]>(
    () => [
      {
        accessorKey: 'no',
        header: 'No.',
        cell: ({ row }) => <Cell.Text value={`${row.index + 1}.`} />,
      },
      {
        accessorKey: 'approvalRequest',
        header: 'Approval Request',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: ({ getValue }) => <Cell.Status value={getValue() as string} />,
      },
      {
        accessorKey: 'approvalDate',
        header: 'Approval Date',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'action',
        header: 'Action',
        cell: ({ row }) => (
          <Button
            onClick={() => router.push(`/portal/profile/approval/${row.original.id}`)}
            className='p-2 text-greyscale-6 hover:text-greyscale-9'
          >
            <Icons.InfoIcon className='w-4 h-4' />
          </Button>
        ),
      },
    ],
    [router],
  )

  const securityDepositInfoComponent = (
    <Form form={securityDepositForm} onSave={handleSecurityDepositSubmit}>
      <div className='flex flex-col gap-4'>
        {/* Security Deposit */}
        <div className='grid grid-cols-3 gap-4 items-center'>
          <Form.Label tooltip='Total security deposit amount'>Security Deposit</Form.Label>
          <div className='col-span-2 flex items-center gap-2'>
            : <Form.Input name='securityDeposit' disabled className='bg-greyscale-2 w-full' />
          </div>
        </div>

        {/* Remaining Security Deposit */}
        <div className='grid grid-cols-3 gap-4 items-center'>
          <Form.Label tooltip='Remaining security deposit balance'>Remaining Security Deposit</Form.Label>
          <div className='col-span-2 flex items-center gap-2'>
            : <Form.Input name='remainingSecurityDeposit' disabled className='bg-greyscale-2 w-full' />
          </div>
        </div>
      </div>
    </Form>
  )

  return (
    <CardBorder className='w-full flex flex-col gap-6 bg-greyscale-0'>
      {/* Header */}
      <div className='w-full flex items-center justify-between'>
        <div className='flex items-center gap-2'>
          <Icons.ContractIcon className='w-5 h-5 text-brand' />
          <div className='plabs-title-medium-16 text-greyscale-10'>Product Details</div>
        </div>
      </div>

      <TableCard
        title='Subscription Information'
        columns={subscriptionColumns}
        data={{ data: SUBSCRIPTION_RECORDS }}
        isLoading={false}
        isServerSide={false}
        canExport={false}
        canImport={false}
        canFilter={false}
        canSearch={true}
        searchPlaceholder='Search subscription'
        isAccordion={true}
        infoComponent={securityDepositInfoComponent}
      />

      <TableCard
        title='Purchase Information'
        columns={purchaseColumns}
        data={{ data: PURCHASE_RECORDS }}
        isLoading={false}
        isServerSide={false}
        canExport={false}
        canImport={false}
        canFilter={false}
        canSearch={true}
        searchPlaceholder='Search product'
        isAccordion={true}
      />

      <TableCard
        title='Approval Record Information'
        columns={approvalRecordColumns}
        data={{ data: APPROVAL_RECORDS_PROFILE }}
        isLoading={false}
        isServerSide={false}
        canExport={false}
        canImport={false}
        canFilter={false}
        canSearch={true}
        searchPlaceholder='Search product'
        isAccordion={true}
      />
    </CardBorder>
  )
}
