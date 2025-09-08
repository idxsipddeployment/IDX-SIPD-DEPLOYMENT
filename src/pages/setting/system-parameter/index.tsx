import TableCard from '@/components/ui/table/tableCard'
import { Button } from '@/components/ui/button/button'
import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import { ColumnDef } from '@tanstack/react-table'
import { useState } from 'react'
import Dashboard from '@/components/ui/layout/dashboard'

interface SystemParameterData {
  id: number
  name: string
  value: string
}

const columns: ColumnDef<SystemParameterData>[] = [
  {
    accessorKey: 'id',
    header: 'No.',
    cell: ({ row }) => <Cell.Text value={row.index + 1} />,
    size: 60,
  },
  {
    accessorKey: 'name',
    header: 'Parameter name',
    cell: (info) => <Cell.Text value={info.getValue() as string} />,
    size: 300,
  },
  {
    accessorKey: 'value',
    header: 'Parameter value',
    cell: (info) => <Cell.Text value={info.getValue() as string} />,
    size: 300,
  },
]

const DUMMY_PARAMS: SystemParameterData[] = [
  { id: 1, name: 'Billing Cycle', value: '3' },
  { id: 2, name: 'Subscription Deposit (in %)', value: '300' },
  { id: 3, name: 'Subscription Deposit (in amount)', value: '1000000' },
  { id: 4, name: 'Penalty Days', value: '30' },
  { id: 5, name: 'Penalty Value', value: '10' },
  { id: 6, name: 'Subscription Pro Rate Date Greater Than', value: '1' },
  { id: 7, name: 'Last Date Unit Of Count Report Submit', value: '12' },
  { id: 8, name: 'Last Date Index Of Count Report Submit', value: '12' },
  { id: 9, name: 'Notification Of Termination At Least in Month', value: '3' },
  { id: 10, name: 'Billing Notification 3', value: '5' },
  { id: 11, name: 'Subscription Subject', value: '<IDX DATA SUBSCRIPTION>' },
  { id: 12, name: 'Termination Subject', value: '<IDX DATA TERMINATION>' },
  { id: 13, name: 'Invoice Subject', value: '<IDX DATA INVOICES>' },
  { id: 14, name: 'Unit Of Count Last Billing', value: '2023-10-31' },
  { id: 15, name: 'Index Of Count Last Billing', value: '2022-10-31' },
  { id: 16, name: 'Portal Is In Maintenance', value: 'YES' },
  { id: 17, name: 'Allow Submit Report For Current Month', value: 'YES' },
  { id: 18, name: 'Previous Number of Days EOD', value: '30' },
  { id: 19, name: 'Password Lifetime', value: '60' },
  { id: 20, name: 'Run Push to Object Storage', value: 'YES' },
  { id: 21, name: 'Subsidy Send to Billing', value: 'YES' },
  { id: 22, name: 'Security Deposit Adjustment Send to Billing', value: 'YES' },
  { id: 23, name: 'Housekeeping File and Data Lifetime', value: '30' },
  { id: 24, name: 'Housekeeping File and Data Lifetime SID', value: '3' },
  { id: 25, name: 'SID Recalculation Request', value: '-' },
  { id: 26, name: 'ODX Notification Registration Success', value: '-' },
  { id: 27, name: 'ODX Notification Activated User ID & Password', value: '-' },
]

const Page = () => {
  const [search, setSearch] = useState('')
  const filtered = DUMMY_PARAMS.filter((param) => param.name.toLowerCase().includes(search.toLowerCase()))

  return (
    <TableCard
      title='System Parameter'
      icon={<Icons.FolderIcon className='text-brand size-6' />}
      columns={columns}
      data={{ data: filtered }}
      isLoading={false}
      isServerSide={false}
      canSearch={true}
      searchPlaceholder='Search Parameter Name...'
      actionButtons={
        <Button className='btn-outline-greyscale btn-sm' icon='edit' href='/setting/system-parameter/edit'>
          Edit Parameter
        </Button>
      }
      canExport={false}
      canImport={false}
      canFilter={false}
      withPagination={false}
    />
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
