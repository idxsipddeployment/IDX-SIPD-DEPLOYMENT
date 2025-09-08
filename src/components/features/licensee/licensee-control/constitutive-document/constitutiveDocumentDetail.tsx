import { Button } from '@/components/ui/button/button'
import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import { useMemo, useState } from 'react'
import DeleteDialog from '@/components/ui/dialog/deleteDialog'
import { useRouter } from 'next/router'
import ConstitutiveDocumentForm from './constitutiveDocumentForm'
import LicenseeControlLog from '../licenseeControlLog'
import DataTable from '@/components/ui/table/dataTable'
import { Switch } from '@/components/ui/form/switch'
import Link from 'next/link'

const DUMMY_DATA = {
  id: 1,
  licensee_domicile: 'Licensee Domicile 1',
  constitutive_document_status: true,
}

const TABLE_DATA = [
  {
    id: 1,
    document_name_english: 'Constitutive Document',
    document_name_bahasa: 'Constitutive Document',
    status: true,
  },
  {
    id: 2,
    document_name_english: 'List of current Board Directors',
    document_name_bahasa: 'List of current Board Directors',
    status: true,
  },
]

const ConstitutiveDocumentDetail = () => {
  const router = useRouter()
  const { id } = router.query
  const [isEdit, setIsEdit] = useState(false)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
  const [tableData, setTableData] = useState(TABLE_DATA)

  const columns = useMemo(
    () => [
      {
        header: 'No.',
        accessorKey: 'id',
        cell: ({ row }: { row: { index: number } }) => row.index + 1,
        size: 50,
      },
      {
        header: 'Document Name English',
        accessorKey: 'document_name_english',
      },
      {
        header: 'Document Name Bahasa',
        accessorKey: 'document_name_bahasa',
      },
      {
        header: 'Status',
        accessorKey: 'status',
        cell: ({ row }: { row: { original: { id: number; status: boolean } } }) => (
          <Switch
            checked={row.original.status}
            onCheckedChange={() => {
              const newData = tableData.map((item) =>
                item.id === row.original.id ? { ...item, status: !item.status } : item,
              )
              setTableData(newData)
            }}
          />
        ),
        size: 80,
      },
      {
        id: 'action',
        header: 'Action',
        cell: ({ row }: { row: { original: { id: number } } }) => (
          <Link href={`/licensee/control/constitutive-document/${row.original.id}/${row.original.id}`}>
            <Icons.InfoIcon className='text-gray-500 size-5' />
            <span className='sr-only'>View Details</span>
          </Link>
        ),
        size: 80,
      },
    ],
    [tableData],
  )

  const actionButtons = (
    <div className='flex items-center gap-2'>
      {!isEdit && (
        <Button
          className='btn-brand btn-sm whitespace-nowrap'
          icon='plus'
          href='/licensee/control/constitutive-document/1/new'
        >
          Add New Constitutive Document
        </Button>
      )}
    </div>
  )

  return (
    <div className='flex flex-col gap-6'>
      <DetailCard
        title='Constitutive Document Details'
        icon={<Icons.FolderIcon className='text-brand size-5' />}
        actionButtons={actionButtons}
      >
        <ConstitutiveDocumentForm
          onSave={() => {}}
          onCancel={() => setIsEdit(false)}
          isLoading={false}
          isSubmitting={false}
          initialValues={DUMMY_DATA}
          isEdit={isEdit}
        />
        <DataTable
          dataQuery={{ data: tableData }}
          columns={columns}
          isLoading={false}
          isServerSide={false}
          withPagination={true}
        />
      </DetailCard>
      {!isEdit && <LicenseeControlLog title='Constitutive Document Log' />}
    </div>
  )
}

export default ConstitutiveDocumentDetail
