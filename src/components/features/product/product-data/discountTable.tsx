import TableCard from '@/components/ui/table/tableCard'
import { Button } from '@/components/ui/button/button'
import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import { ColumnDef } from '@tanstack/react-table'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import DiscountDialogForm from './discountDialogForm'
import { useModal } from '@/hooks/useModal'
import { useMemo } from 'react'
import moment from 'moment'

// --- Types ---
interface DiscountData {
  id: number
  productName: string
  discountType: 'Percentage' | 'Amount'
  discountAmount: string
  discountDateFrom: string
  discountDateTo: string
  status: 'Active' | 'Deactive'
  creator: string
}

// --- Dummy Data ---
const DUMMY_DISCOUNT_DATA: DiscountData[] = [
  {
    id: 1,
    productName: 'IDX Equity Real Time 5 Level Market Depth',
    discountType: 'Percentage',
    discountAmount: '25%',
    discountDateFrom: '2024-10-15',
    discountDateTo: '2024-10-25',
    status: 'Active',
    creator: 'Dimas Adhikoro',
  },
  {
    id: 2,
    productName: 'IDX Equity Real Time 5 Level Market Depth',
    discountType: 'Amount',
    discountAmount: '250.000',
    discountDateFrom: '2024-10-15',
    discountDateTo: '2024-10-25',
    status: 'Deactive',
    creator: 'Dimas Adhikoro',
  },
  {
    id: 3,
    productName: 'IDX Equity Real Time 5 Level Market Depth',
    discountType: 'Percentage',
    discountAmount: '25%',
    discountDateFrom: '2024-10-15',
    discountDateTo: '2024-10-25',
    status: 'Active',
    creator: 'Dimas Adhikoro',
  },
  {
    id: 4,
    productName: 'IDX Equity Real Time 5 Level Market Depth',
    discountType: 'Amount',
    discountAmount: '250.000',
    discountDateFrom: '2024-10-15',
    discountDateTo: '2024-10-25',
    status: 'Deactive',
    creator: 'Dimas Adhikoro',
  },
]

// --- Component ---
const DiscountTable = ({ disabled }: { disabled?: boolean }) => {
  const { openModal, closeModal, modal, selectedValue } = useModal()

  const discountColumns: ColumnDef<DiscountData>[] = useMemo(
    () => [
      {
        accessorKey: 'id',
        header: 'No.',
        cell: ({ row }) => <Cell.Text value={row.index + 1} />,
        size: 60,
      },
      {
        accessorKey: 'productName',
        header: 'Product Name',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        size: 220,
      },
      {
        accessorKey: 'discountType',
        header: 'Discount Type',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        size: 120,
      },
      {
        accessorKey: 'discountAmount',
        header: 'Discount Amount',
        cell: (info) => {
          const value = info.getValue() as string
          return value.includes('\n') ? (
            <div>
              {value.split('\n').map((v, i) => (
                <div key={i}>{v}</div>
              ))}
            </div>
          ) : (
            <Cell.Text value={value} />
          )
        },
        size: 120,
      },
      {
        accessorKey: 'discountDate',
        header: 'Discount Date',
        cell: ({ row }) => {
          const value =
            moment(row.original.discountDateFrom).format('DD/MM/YYYY') +
            ' - ' +
            moment(row.original.discountDateTo).format('DD/MM/YYYY')
          return <Cell.Text value={value} />
        },
        size: 180,
      },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: (info) => <Cell.Status value={info.getValue() as string} />,
        size: 100,
      },
      {
        accessorKey: 'creator',
        header: 'Creator',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        size: 140,
      },
      {
        id: 'action',
        header: 'Action',
        cell: ({ row }) => (
          <button
            type='button'
            onClick={() => {
              openModal('detail', row.original)
            }}
            className='flex items-center justify-center w-8 h-8 rounded hover:bg-greyscale-2'
          >
            <Icons.InfoIcon className='text-gray-500 size-5' />
            <span className='sr-only'>View Details</span>
          </button>
        ),
        size: 80,
      },
    ],
    [],
  )

  return (
    <FormAccordion title='Discount'>
      <TableCard
        title=''
        columns={discountColumns}
        data={{ data: DUMMY_DISCOUNT_DATA }}
        isLoading={false}
        isServerSide={false}
        canExport={false}
        canImport={false}
        canFilter={true}
        canSearch={true}
        withPagination={true}
        actionButtons={
          !disabled && (
            <Button
              className='btn-brand btn-sm'
              icon={<Icons.Plus className='w-4 h-4' />}
              iconPosition='left'
              onClick={() => openModal('add-discount')}
            >
              Add New Discount
            </Button>
          )
        }
      />
      <DiscountDialogForm open={!!modal} onOpenChange={closeModal} data={selectedValue} onDelete={() => {}} />
    </FormAccordion>
  )
}

export default DiscountTable
