import { Button } from '@/components/ui/button/button'
import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import TableCard from '@/components/ui/table/tableCard'
import { ColumnDef } from '@tanstack/react-table'
import Link from 'next/link'
import { useMemo } from 'react'

const AddressInformationTable = () => {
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
        accessorKey: 'invoiceName',
        header: 'Invoice Name',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 200,
      },
      {
        accessorKey: 'invoiceAddress',
        header: 'Invoice Address',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 320,
      },
      {
        accessorKey: 'invoiceZipCode',
        header: 'Invoice Zip Code',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 120,
      },
      {
        accessorKey: 'officeNumber',
        header: 'Office Number',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 180,
      },
      {
        accessorKey: 'mobileNumber',
        header: 'Mobile Number',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        enableSorting: true,
        size: 160,
      },
      {
        id: 'action',
        header: 'Action',
        cell: ({ row }) => (
          <Link href={`/licensee/data/${row.original.id}/address/${row.original.id}`}>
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
      title='Address Information'
      icon={<Icons.FolderIcon className='w-6 h-6 text-brand' />}
      columns={columns}
      data={{ data: DUMMY_ADDRESS_DATA }}
      isLoading={false}
      isServerSide={false}
      canExport={true}
      canImport={true}
      isAccordion
    />
  )
}

export default AddressInformationTable

const DUMMY_ADDRESS_DATA = [
  {
    id: 1,
    invoiceName: 'BCA Market',
    invoiceAddress: 'Komp. Perkantoran Landmarc Pluit Tower A8 Lt. 6 - Biro Kustodian',
    invoiceZipCode: '14450',
    officeNumber: 'info@bca.co.id',
    mobileNumber: '081248120123',
  },
  {
    id: 2,
    invoiceName: 'BCA Market',
    invoiceAddress: 'Komp. Perkantoran Landmarc Pluit Tower A8 Lt. 6 - Biro Kustodian',
    invoiceZipCode: '14450',
    officeNumber: 'info@bca.co.id',
    mobileNumber: '081248120123',
  },
]
