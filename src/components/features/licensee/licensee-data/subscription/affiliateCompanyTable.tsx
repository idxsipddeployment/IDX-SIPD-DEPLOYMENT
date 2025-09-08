import { Button } from '@/components/ui/button/button'
import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import TableCard from '@/components/ui/table/tableCard'
import { ColumnDef } from '@tanstack/react-table'
import { useMemo } from 'react'

const AffiliateCompanyTable = () => {
  const columns = useMemo<ColumnDef<any>[]>(
    () => [
      {
        accessorKey: 'id',
        header: 'No.',
        cell: ({ row }) => <Cell.Text value={row.index + 1} />, // 1-based index
        enableSorting: false,
        size: 60,
      },
      {
        accessorKey: 'companyName',
        header: 'Company Name',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 220,
      },
      {
        accessorKey: 'companyAddress',
        header: 'Company Address',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 340,
      },
      {
        accessorKey: 'companyEmail',
        header: 'Company Email Contact',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 200,
      },
      {
        accessorKey: 'ownership',
        header: 'Ownership',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 100,
      },
    ],
    [],
  )

  return (
    <TableCard
      title='Affiliate Company'
      icon={<Icons.FolderIcon className='w-6 h-6 text-brand' />}
      columns={columns}
      data={{ data: DUMMY_AFFILIATE_COMPANY_DATA }}
      isLoading={false}
      isServerSide={false}
      canExport={false}
      canImport={false}
    />
  )
}

export default AffiliateCompanyTable

const DUMMY_AFFILIATE_COMPANY_DATA = [
  {
    id: 1,
    companyName: 'PT Teknologi Komunikasi',
    companyAddress: 'Jl. Setrasari Tengah no.10, Bandung, Jawa Barat, Indonesia, 42064',
    companyEmail: 'info@tech.id',
    ownership: '20%',
  },
  {
    id: 2,
    companyName: 'PT Teknologi Komunikasi',
    companyAddress: 'Jl. Setrasari Tengah no.10, Bandung, Jawa Barat, Indonesia, 42064',
    companyEmail: 'info@tech.id',
    ownership: '20%',
  },
  {
    id: 3,
    companyName: 'PT Teknologi Komunikasi',
    companyAddress: 'Jl. Setrasari Tengah no.10, Bandung, Jawa Barat, Indonesia, 42064',
    companyEmail: 'info@tech.id',
    ownership: '20%',
  },
  {
    id: 4,
    companyName: 'PT Teknologi Komunikasi',
    companyAddress: 'Jl. Setrasari Tengah no.10, Bandung, Jawa Barat, Indonesia, 42064',
    companyEmail: 'info@tech.id',
    ownership: '20%',
  },
]
