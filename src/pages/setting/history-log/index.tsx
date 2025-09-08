import TableCard from '@/components/ui/table/tableCard'
import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import { ColumnDef } from '@tanstack/react-table'
import Link from 'next/link'
import Dashboard from '@/components/ui/layout/dashboard'

interface HistoryLogData {
  id: number
  user: string
  category: string
  log: string
  logLink?: string
  userLevel: number
  date: string
  time: string
}

const columns: ColumnDef<HistoryLogData>[] = [
  {
    accessorKey: 'id',
    header: 'No.',
    cell: ({ row }) => <Cell.Text value={row.index + 1} />,
    size: 60,
  },
  {
    accessorKey: 'user',
    header: 'User',
    cell: (info) => <Cell.Text value={info.getValue() as string} />,
    size: 180,
  },
  {
    accessorKey: 'category',
    header: 'Category',
    cell: (info) => <Cell.Text value={info.getValue() as string} />,
    size: 120,
  },
  {
    accessorKey: 'log',
    header: 'Log',
    cell: (info) => {
      const value = info.getValue() as string
      const row = info.row.original as HistoryLogData
      return row.logLink ? (
        <Link href={row.logLink} className='text-blue'>
          {value}
        </Link>
      ) : (
        <Cell.Text value={value} />
      )
    },
    size: 320,
  },
  {
    accessorKey: 'userLevel',
    header: 'User Level',
    cell: (info) => <Cell.Text value={info.getValue() as number} />,
    size: 100,
  },
  {
    accessorKey: 'date',
    header: 'Date',
    cell: (info) => {
      const row = info.row.original as HistoryLogData
      return (
        <div>
          <Cell.Text value={row.date} />
          <Cell.Text value={row.time} className='text-xs text-gray-500' />
        </div>
      )
    },
    size: 160,
  },
]

const DUMMY_DATA: HistoryLogData[] = [
  {
    id: 1,
    user: 'Garry Batz',
    category: 'Settings',
    log: 'Change Status user [user] to Active',
    logLink: '#',
    userLevel: 1,
    date: '09 August 2024',
    time: '12:40:28',
  },
  {
    id: 2,
    user: 'Alfred Beahan',
    category: 'Billing',
    log: 'Update Billing Status to Approve - [Billing name]',
    logLink: '#',
    userLevel: 1,
    date: '09 August 2024',
    time: '12:40:28',
  },
  {
    id: 3,
    user: 'Melba Bergstrom',
    category: 'Settings',
    log: 'Delete user [user]',
    logLink: '#',
    userLevel: 2,
    date: '09 August 2024',
    time: '12:40:28',
  },
  {
    id: 4,
    user: 'Jesus Bartell',
    category: 'Settings',
    log: 'Create new user [user]',
    logLink: '#',
    userLevel: 1,
    date: '09 August 2024',
    time: '12:40:28',
  },
  {
    id: 5,
    user: 'Johnnie Nolan',
    category: 'Billing',
    log: 'Update Billing Status to Approve - [Billing name]',
    logLink: '#',
    userLevel: 1,
    date: '09 August 2024',
    time: '12:40:28',
  },
  {
    id: 6,
    user: 'Kerry Rodriguez',
    category: 'Billing',
    log: 'Update Billing Status to Approve - [Billing name]',
    logLink: '#',
    userLevel: 1,
    date: '09 August 2024',
    time: '12:40:28',
  },
  {
    id: 7,
    user: 'Janie Kunde',
    category: 'Mailbox',
    log: 'Create Mail to [Email]',
    logLink: '#',
    userLevel: 2,
    date: '09 August 2024',
    time: '12:40:28',
  },
  {
    id: 8,
    user: 'Bertha Lehner',
    category: 'Record',
    log: 'Update Record [Record]',
    logLink: '#',
    userLevel: 2,
    date: '09 August 2024',
    time: '12:40:28',
  },
  {
    id: 9,
    user: 'Jon Abbott',
    category: 'Product',
    log: 'Update Product [Product Name]',
    logLink: '#',
    userLevel: 1,
    date: '09 August 2024',
    time: '12:40:28',
  },
  {
    id: 10,
    user: 'Nicole Rodriguez',
    category: 'Product',
    log: 'Update Product [Product Name]',
    logLink: '#',
    userLevel: 1,
    date: '09 August 2024',
    time: '12:40:28',
  },
  {
    id: 11,
    user: 'Kimberly Waters',
    category: 'Record',
    log: 'Update Record [Record]',
    logLink: '#',
    userLevel: 2,
    date: '09 August 2024',
    time: '12:40:28',
  },
  {
    id: 12,
    user: 'Guadalupe Rempel',
    category: 'Licensee',
    log: 'Update Licensee [Licensee]',
    logLink: '#',
    userLevel: 1,
    date: '09 August 2024',
    time: '12:40:28',
  },
]

const Page = () => {
  return (
    <TableCard
      title='History Log'
      icon={<Icons.FolderIcon className='text-brand size-6' />}
      columns={columns}
      data={{ data: DUMMY_DATA }}
      isLoading={false}
      isServerSide={false}
      canSearch={true}
      canFilter={true}
      canExport={false}
      canImport={false}
      withPagination={true}
      searchPlaceholder='Search Log'
    />
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
