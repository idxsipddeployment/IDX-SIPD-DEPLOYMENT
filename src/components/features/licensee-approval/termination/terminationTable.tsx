import { useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/router'
import { ColumnDef } from '@tanstack/react-table'
import TableCard from '@/components/ui/table/tableCard'
import Cell from '@/components/ui/table/cells'
import { Icons } from '@/components/ui/icons'
import { Button } from '@/components/ui/button/button'
import { useTableRowsSelection } from '@/hooks/useTableRowsSelection'
import Link from 'next/link'
import TerminateDialog from '@/components/ui/dialog/terminateDialog'
import DeclineDialog from '@/components/ui/dialog/declineDialog'

interface TerminationData {
  id: string
  licenseeName: string
  licenseeEmail: string
  accountType: string
  companyType: string
  licenseeDomicile: string
  status: string
  requestDate: string
}

interface TerminationTableProps {
  data?: TerminationData[]
}

const DUMMY_DATA: TerminationData[] = [
  {
    id: '1',
    licenseeName: 'PT Bank Central Asia TBK',
    licenseeEmail: 'admin@bca.co.id',
    accountType: 'Company',
    companyType: 'Bank',
    licenseeDomicile: 'Local',
    status: 'Need Approval',
    requestDate: '09 August 2024 12:40:28',
  },
  {
    id: '2',
    licenseeName: 'Stark Enterprise Pte Ltd',
    licenseeEmail: 'admin@stark.com',
    accountType: 'Company',
    companyType: 'Securities',
    licenseeDomicile: 'Foreign',
    status: 'Need Approval',
    requestDate: '09 August 2024 12:40:28',
  },
  {
    id: '3',
    licenseeName: 'PT Bank Central Asia TBK',
    licenseeEmail: 'admin@bca.co.id',
    accountType: 'Company',
    companyType: 'Bank',
    licenseeDomicile: 'Local',
    status: 'Need Approval',
    requestDate: '09 August 2024 12:40:28',
  },
  {
    id: '4',
    licenseeName: 'Stark Enterprise Pte Ltd',
    licenseeEmail: 'admin@stark.com',
    accountType: 'Company',
    companyType: 'Securities',
    licenseeDomicile: 'Foreign',
    status: 'Need Approval',
    requestDate: '09 August 2024 12:40:28',
  },
  {
    id: '5',
    licenseeName: 'PT Bank Central Asia TBK',
    licenseeEmail: 'admin@bca.co.id',
    accountType: 'Company',
    companyType: 'Bank',
    licenseeDomicile: 'Local',
    status: 'Need Approval',
    requestDate: '09 August 2024 12:40:28',
  },
  {
    id: '6',
    licenseeName: 'Stark Enterprise Pte Ltd',
    licenseeEmail: 'admin@stark.com',
    accountType: 'Company',
    companyType: 'Securities',
    licenseeDomicile: 'Foreign',
    status: 'Need Approval',
    requestDate: '09 August 2024 12:40:28',
  },
  {
    id: '7',
    licenseeName: 'PT Bank Central Asia TBK',
    licenseeEmail: 'admin@bca.co.id',
    accountType: 'Company',
    companyType: 'Bank',
    licenseeDomicile: 'Local',
    status: 'Need Approval',
    requestDate: '09 August 2024 12:40:28',
  },
  {
    id: '8',
    licenseeName: 'Stark Enterprise Pte Ltd',
    licenseeEmail: 'admin@stark.com',
    accountType: 'Company',
    companyType: 'Securities',
    licenseeDomicile: 'Foreign',
    status: 'Need Approval',
    requestDate: '09 August 2024 12:40:28',
  },
  {
    id: '9',
    licenseeName: 'PT Bank Central Asia TBK',
    licenseeEmail: 'admin@bca.co.id',
    accountType: 'Company',
    companyType: 'Bank',
    licenseeDomicile: 'Local',
    status: 'Need Approval',
    requestDate: '09 August 2024 12:40:28',
  },
  {
    id: '10',
    licenseeName: 'Stark Enterprise Pte Ltd',
    licenseeEmail: 'admin@stark.com',
    accountType: 'Company',
    companyType: 'Securities',
    licenseeDomicile: 'Foreign',
    status: 'Need Approval',
    requestDate: '09 August 2024 12:40:28',
  },
  {
    id: '11',
    licenseeName: 'PT Bank Central Asia TBK',
    licenseeEmail: 'admin@bca.co.id',
    accountType: 'Company',
    companyType: 'Bank',
    licenseeDomicile: 'Local',
    status: 'Need Approval',
    requestDate: '09 August 2024 12:40:28',
  },
  {
    id: '12',
    licenseeName: 'Stark Enterprise Pte Ltd',
    licenseeEmail: 'admin@stark.com',
    accountType: 'Company',
    companyType: 'Securities',
    licenseeDomicile: 'Foreign',
    status: 'Need Approval',
    requestDate: '09 August 2024 12:40:28',
  },
]

const TerminationTable = ({ data = DUMMY_DATA }: TerminationTableProps) => {
  const router = useRouter()
  const tableRef = useRef<any>(null)
  const { selectedRows, onRowSelectionChange, onAllRowsSelectionChange, onResetRowsSelection } = useTableRowsSelection()
  const [openDecline, setOpenDecline] = useState(false)
  const [openTerminate, setOpenTerminate] = useState(false)

  const handleDecline = (data: { notes: string }) => {
    console.log('Declined termination for:', selectedRows, 'with notes:', data.notes)
    setOpenDecline(false)
    if (tableRef.current) {
      onResetRowsSelection(tableRef.current)
    }
  }

  const handleTerminate = () => {
    console.log('Terminated for:', selectedRows)
    setOpenTerminate(false)
    if (tableRef.current) {
      onResetRowsSelection(tableRef.current)
    }
  }

  const columns = useMemo<ColumnDef<TerminationData, any>[]>(
    () => [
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
        cell: ({ row }) => (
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
      {
        accessorKey: 'id',
        header: 'No.',
        cell: ({ row }) => <Cell.Text value={row.index + 1} />,
        size: 60,
      },
      {
        accessorKey: 'licenseeName',
        header: 'Licensee Name',
        cell: ({ row }) => <Cell.Text value={row.original.licenseeName} />,
        size: 200,
      },
      {
        accessorKey: 'licenseeEmail',
        header: 'Licensee Email',
        cell: ({ row }) => <Cell.Text value={row.original.licenseeEmail} />,
        size: 180,
      },
      {
        accessorKey: 'accountType',
        header: 'Account Type',
        cell: ({ row }) => <Cell.Text value={row.original.accountType} />,
        size: 120,
      },
      {
        accessorKey: 'companyType',
        header: 'Company Type',
        cell: ({ row }) => <Cell.Text value={row.original.companyType} />,
        size: 120,
      },
      {
        accessorKey: 'licenseeDomicile',
        header: 'Licensee Domicile',
        cell: ({ row }) => <Cell.Text value={row.original.licenseeDomicile} />,
        size: 140,
      },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: ({ row }) => <Cell.Status value={row.original.status} />,
        size: 120,
      },
      {
        accessorKey: 'requestDate',
        header: 'Request Date',
        cell: ({ row }) => <Cell.Text value={row.original.requestDate} />,
        size: 180,
      },
      {
        id: 'action',
        header: 'Action',
        cell: ({ row }) => (
          <Link href={`/licensee-approval/termination/${row.original.id}`}>
            <Icons.Info className='text-gray-500 size-5' />
            <span className='sr-only'>View Details</span>
          </Link>
        ),
        size: 80,
      },
    ],
    [onAllRowsSelectionChange, onRowSelectionChange],
  )

  return (
    <>
      <TableCard
        title='Termination - Licensee'
        icon={<Icons.ContractIcon className='w-5 h-5 text-brand' />}
        columns={columns}
        data={{ data: data }}
        isLoading={false}
        isServerSide={false}
        canExport={true}
        canImport={false}
        canFilter={true}
        canSearch={true}
        searchPlaceholder='Search Licensee'
        actionButtons={
          selectedRows.length > 0 && (
            <div className='flex gap-3'>
              <Button className='btn-outline-greyscale btn-sm' iconPosition='left' onClick={() => setOpenDecline(true)}>
                Declined
              </Button>
              <Button className='btn-red btn-sm' iconPosition='left' onClick={() => setOpenTerminate(true)}>
                Terminate
              </Button>
            </div>
          )
        }
      />

      {/* Dialogs */}
      <DeclineDialog
        isOpen={openDecline}
        onClose={() => setOpenDecline(false)}
        onDecline={handleDecline}
        title='Declined Termination'
        description='Are you sure you want to declined this termination? This action cannot be undone.'
      />
      <TerminateDialog
        isOpen={openTerminate}
        onClose={() => setOpenTerminate(false)}
        onSubmit={handleTerminate}
        type='licensee'
      />
    </>
  )
}

export default TerminationTable
