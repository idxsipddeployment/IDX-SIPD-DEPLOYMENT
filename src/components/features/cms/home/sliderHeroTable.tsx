import TableCard from '@/components/ui/table/tableCard'
import { Button } from '@/components/ui/button/button'
import { Icons } from '@/components/ui/icons'
import Cell from '@/components/ui/table/cells'
import { ColumnDef } from '@tanstack/react-table'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import { useModal } from '@/hooks/useModal'
import { useMemo } from 'react'
import moment from 'moment'

// --- Types ---
interface SliderHeroData {
  id: number
  headlineBahasa: string
  headlineEnglish: string
  releaseDate: string
}

// --- Dummy Data ---
const DUMMY_SLIDER_HERO_DATA: SliderHeroData[] = [
  {
    id: 1,
    headlineBahasa: 'Investor Reward Program 2025',
    headlineEnglish: 'Investor Reward Program 2025',
    releaseDate: '2024-08-09T12:49:28',
  },
  {
    id: 2,
    headlineBahasa: 'Insan BEI Tidak Menerima Gratifikasi dalam Bentuk Apapun',
    headlineEnglish: 'Calling All IDX personnel do not accept gratuities in any form',
    releaseDate: '2024-08-09T12:49:28',
  },
  {
    id: 3,
    headlineBahasa: 'Waspada Penipuan yang Mengatasnamakan BEI',
    headlineEnglish: 'Beware of Fraud in the Name of the IDX',
    releaseDate: '2024-08-09T12:49:28',
  },
]

// --- Component ---
const SliderHeroTable = ({ disabled }: { disabled?: boolean }) => {
  const { openModal, closeModal, modal, selectedValue } = useModal()

  const columns: ColumnDef<SliderHeroData>[] = useMemo(
    () => [
      {
        accessorKey: 'id',
        header: 'No.',
        cell: ({ row }) => <Cell.Text value={row.index + 1} />, // 1-based index
        size: 60,
      },
      {
        accessorKey: 'headlineBahasa',
        header: 'Headline Bahasa',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        size: 300,
      },
      {
        accessorKey: 'headlineEnglish',
        header: 'Headline English',
        cell: (info) => <Cell.Text value={info.getValue() as string} />,
        size: 300,
      },
      {
        accessorKey: 'releaseDate',
        header: 'Release Date',
        cell: (info) => <Cell.Text value={moment(info.getValue() as string).format('DD MMMM YYYY\nHH:mm:ss')} />,
        size: 180,
      },
      {
        id: 'action',
        header: 'Action',
        cell: ({ row }) => (
          <div className='flex gap-2'>
            <Button
              type='button'
              className='flex items-center justify-center w-8 h-8 rounded hover:bg-greyscale-2 btn-outline-greyscale btn-sm border-none'
              href={`/cms/home/${row.original.id}`}
            >
              <Icons.Edit2 className='text-greyscale-6 size-5' />
              <span className='sr-only'>Edit</span>
            </Button>
            <Button
              type='button'
              onClick={() => openModal('delete', row.original)}
              className='flex items-center justify-center w-8 h-8 rounded hover:bg-greyscale-2 btn-outline-greyscale btn-sm border-none'
            >
              <Icons.Trash className='text-red size-5' />
              <span className='sr-only'>Delete</span>
            </Button>
          </div>
        ),
        size: 80,
      },
    ],
    [],
  )

  return (
    <FormAccordion title='Slider Hero'>
      <TableCard
        title=''
        columns={columns}
        data={{ data: DUMMY_SLIDER_HERO_DATA }}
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
              href='/cms/home/add-slider'
            >
              Add Slider Hero
            </Button>
          )
        }
      />
    </FormAccordion>
  )
}

export default SliderHeroTable
