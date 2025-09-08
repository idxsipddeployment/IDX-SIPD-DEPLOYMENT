import { Button } from '@/components/ui/button/button'
import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import TableCard from '@/components/ui/table/tableCard'
import { ColumnDef } from '@tanstack/react-table'
import Link from 'next/link'
import { useMemo } from 'react'

const LicenseeDataTable = () => {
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
        accessorKey: 'licenseeName',
        header: 'Licensee Name',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 200,
      },
      {
        accessorKey: 'licenseeEmail',
        header: 'Licensee Email',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 200,
      },
      {
        accessorKey: 'accountType',
        header: 'Account Type',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 120,
      },
      {
        accessorKey: 'companyType',
        header: 'Company Type',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 160,
      },
      {
        accessorKey: 'domicile',
        header: 'Domicile',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 100,
      },
      {
        accessorKey: 'licenseeStatus',
        header: 'Licensee Status',
        cell: (info) => <Cell.Status value={info.getValue() as string} />,
        enableSorting: true,
        size: 140,
      },
      {
        accessorKey: 'createdDate',
        header: 'Created Date',
        cell: ({ row }) => (
          <div className='flex flex-col'>
            <Cell.Text value={row.original.createdDate} />
            <Cell.Text value={row.original.createdTime} className='text-xs text-gray-500' />
          </div>
        ),
        enableSorting: true,
        size: 120,
      },
      {
        accessorKey: 'terminatedDate',
        header: 'Terminated Date',
        cell: ({ row }) => (
          <div className='flex flex-col'>
            <Cell.Text value={row.original.terminatedDate || '-'} />
            <Cell.Text value={row.original.terminatedTime || ''} className='text-xs text-gray-500' />
          </div>
        ),
        enableSorting: true,
        size: 120,
      },
      {
        id: 'action',
        header: 'Action',
        cell: ({ row }) => (
          <Link href={`/licensee/data/${row.original.id}`}>
            <Icons.InfoIcon className='text-gray-500 size-5' />
            <span className='sr-only'>View Details</span>
          </Link>
        ),
        size: 60,
      },
    ],
    [],
  )

  return (
    <TableCard
      title='Licensee Data'
      icon={<Icons.FolderIcon className='w-6 h-6 text-brand' />}
      columns={columns}
      data={{ data: DUMMY_UOC_DATA }}
      isLoading={false}
      isServerSide={false}
      canExport={true}
      canImport={true}
    />
  )
}

export default LicenseeDataTable

const DUMMY_UOC_DATA = [
  {
    id: 1,
    licenseeName: 'PT Bank Central Asia TBK',
    licenseeEmail: 'admin@bca.co.id',
    accountType: 'Company',
    companyType: 'Data Vendor',
    domicile: 'Local',
    licenseeStatus: 'Licensee',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    terminatedDate: '',
    terminatedTime: '',
  },
  {
    id: 2,
    licenseeName: 'Stark Enterprise Pte Ltd',
    licenseeEmail: 'jarvis@stark.com',
    accountType: 'Personal',
    companyType: 'Exchange Member',
    domicile: 'Foreign',
    licenseeStatus: 'Licensee',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    terminatedDate: '',
    terminatedTime: '',
  },
  {
    id: 3,
    licenseeName: 'PT Bank Central Asia TBK',
    licenseeEmail: 'admin@bca.co.id',
    accountType: 'Company',
    companyType: 'Data Vendor',
    domicile: 'Local',
    licenseeStatus: 'Licensee',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    terminatedDate: '',
    terminatedTime: '',
  },
  {
    id: 4,
    licenseeName: 'Stark Enterprise Pte Ltd',
    licenseeEmail: 'jarvis@stark.com',
    accountType: 'Personal',
    companyType: 'Exchange Member',
    domicile: 'Foreign',
    licenseeStatus: 'Licensee',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    terminatedDate: '',
    terminatedTime: '',
  },
  {
    id: 5,
    licenseeName: 'PT Bank Central Asia TBK',
    licenseeEmail: 'admin@bca.co.id',
    accountType: 'Company',
    companyType: 'Data Vendor',
    domicile: 'Local',
    licenseeStatus: 'Terminated',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    terminatedDate: '09 August 2024',
    terminatedTime: '12:40:28',
  },
  {
    id: 6,
    licenseeName: 'Stark Enterprise Pte Ltd',
    licenseeEmail: 'jarvis@stark.com',
    accountType: 'Personal',
    companyType: 'Exchange Member',
    domicile: 'Foreign',
    licenseeStatus: 'Suspended',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    terminatedDate: '',
    terminatedTime: '',
  },
  {
    id: 7,
    licenseeName: 'PT Bank Central Asia TBK',
    licenseeEmail: 'admin@bca.co.id',
    accountType: 'Company',
    companyType: 'Data Vendor',
    domicile: 'Local',
    licenseeStatus: 'Licensee',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    terminatedDate: '',
    terminatedTime: '',
  },
  {
    id: 8,
    licenseeName: 'Stark Enterprise Pte Ltd',
    licenseeEmail: 'jarvis@stark.com',
    accountType: 'Personal',
    companyType: 'Exchange Member',
    domicile: 'Foreign',
    licenseeStatus: 'Non Licensee',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    terminatedDate: '',
    terminatedTime: '',
  },
  {
    id: 9,
    licenseeName: 'PT Bank Central Asia TBK',
    licenseeEmail: 'admin@bca.co.id',
    accountType: 'Company',
    companyType: 'Data Vendor',
    domicile: 'Local',
    licenseeStatus: 'Licensee',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    terminatedDate: '',
    terminatedTime: '',
  },
  {
    id: 10,
    licenseeName: 'Stark Enterprise Pte Ltd',
    licenseeEmail: 'jarvis@stark.com',
    accountType: 'Personal',
    companyType: 'Exchange Member',
    domicile: 'Foreign',
    licenseeStatus: 'Non Licensee',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    terminatedDate: '',
    terminatedTime: '',
  },
  {
    id: 11,
    licenseeName: 'PT Bank Central Asia TBK',
    licenseeEmail: 'admin@bca.co.id',
    accountType: 'Company',
    companyType: 'Data Vendor',
    domicile: 'Local',
    licenseeStatus: 'Licensee',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    terminatedDate: '',
    terminatedTime: '',
  },
  {
    id: 12,
    licenseeName: 'Stark Enterprise Pte Ltd',
    licenseeEmail: 'jarvis@stark.com',
    accountType: 'Personal',
    companyType: 'Exchange Member',
    domicile: 'Foreign',
    licenseeStatus: 'Non Licensee',
    createdDate: '09 August 2024',
    createdTime: '12:40:28',
    terminatedDate: '',
    terminatedTime: '',
  },
]
