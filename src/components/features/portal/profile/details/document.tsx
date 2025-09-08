import { useRouter } from 'next/router'
import { useMemo } from 'react'
import CardBorder from '@/components/ui/card/cardBorder'
import { ColumnDef } from '@tanstack/react-table'
import Cell from '@/components/ui/table/cells'
import TableCard from '@/components/ui/table/tableCard'
import { DOCUMENT_RECORDS, APPLICATION_FORM_RECORDS } from '@/CONSTANT/DATA/PROFILE'
import { Icons } from '@/components/ui/icons'
import { Button } from '@/components/ui/button/button'

export const Document = () => {
  const router = useRouter()

  const documentColumns = useMemo<ColumnDef<any, any>[]>(
    () => [
      {
        accessorKey: 'no',
        header: 'No.',
        cell: ({ row }) => <Cell.Text value={`${row.index + 1}.`} />,
      },
      {
        accessorKey: 'documentName',
        header: 'Document Name',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'documentType',
        header: 'Document Type',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'files',
        header: 'Files',
        cell: ({ getValue }) => (
          <div className='flex items-center gap-2'>
            <Icons.FileClip className='w-4 h-4 text-brand' />
            <span className='text-brand underline cursor-pointer'>{getValue()}</span>
          </div>
        ),
      },
      {
        accessorKey: 'createdDate',
        header: 'Created Date',
        cell: ({ row }) => {
          const record = row.original
          return (
            <div className='flex flex-col'>
              <Cell.Text value={record.createdDate} />
              <Cell.Text value={record.createdTime} className='text-xs text-greyscale-6' />
            </div>
          )
        },
      },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: ({ getValue }) => <Cell.Status value={getValue() as string} />,
      },
      {
        accessorKey: 'action',
        header: 'Action',
        cell: ({ row }) => (
          <Button
            onClick={() => router.push(`/portal/profile/document/${row.original.id}`)}
            className='p-2 text-greyscale-6 hover:text-greyscale-9'
          >
            <Icons.InfoIcon className='w-4 h-4' />
          </Button>
        ),
      },
    ],
    [router],
  )

  const applicationFormColumns = useMemo<ColumnDef<any, any>[]>(
    () => [
      {
        accessorKey: 'no',
        header: 'No.',
        cell: ({ row }) => <Cell.Text value={`${row.index + 1}.`} />,
      },
      {
        accessorKey: 'applicationFormName',
        header: 'Application Form Name',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'files',
        header: 'Files',
        cell: ({ getValue }) => (
          <div className='flex items-center gap-2'>
            <Icons.FileClip className='w-4 h-4 text-brand' />
            <span className='text-brand underline cursor-pointer'>{getValue()}</span>
          </div>
        ),
      },
      {
        accessorKey: 'createdDate',
        header: 'Created Date',
        cell: ({ row }) => {
          const record = row.original
          return (
            <div className='flex flex-col'>
              <Cell.Text value={record.createdDate} />
              <Cell.Text value={record.createdTime} className='text-xs text-greyscale-6' />
            </div>
          )
        },
      },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: ({ getValue }) => <Cell.Status value={getValue() as string} />,
      },
      {
        accessorKey: 'action',
        header: 'Action',
        cell: ({ row }) => (
          <Button
            onClick={() => router.push(`/portal/profile/application-form/${row.original.id}`)}
            className='p-2 text-greyscale-6 hover:text-greyscale-9'
          >
            <Icons.InfoIcon className='w-4 h-4' />
          </Button>
        ),
      },
    ],
    [router],
  )

  return (
    <CardBorder className='w-full flex flex-col gap-6 bg-greyscale-0'>
      {/* Header */}
      <div className='w-full flex items-center justify-between'>
        <div className='flex items-center gap-2'>
          <Icons.ContractIcon className='w-5 h-5 text-brand' />
          <div className='plabs-title-medium-16 text-greyscale-10'>Document</div>
        </div>
      </div>

      <TableCard
        title='Document Information'
        columns={documentColumns}
        data={{ data: DOCUMENT_RECORDS }}
        isLoading={false}
        isServerSide={false}
        canExport={false}
        canImport={false}
        canFilter={true}
        canSearch={true}
        searchPlaceholder='Search document'
        isAccordion={true}
      />

      <TableCard
        title='Application Form Information'
        columns={applicationFormColumns}
        data={{ data: APPLICATION_FORM_RECORDS }}
        isLoading={false}
        isServerSide={false}
        canExport={false}
        canImport={false}
        canFilter={true}
        canSearch={true}
        searchPlaceholder='Search application form'
        isAccordion={true}
      />
    </CardBorder>
  )
}
