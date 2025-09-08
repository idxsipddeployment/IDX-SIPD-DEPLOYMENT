import { useForm } from 'react-hook-form'
import Form from '@/components/ui/form'
import { useRouter } from 'next/router'
import { useState, useMemo } from 'react'
import Dialog from '@/components/ui/dialog'
import TableCard from '@/components/ui/table/tableCard'
import Cell from '@/components/ui/table/cells'

const divisionOptions = [
  { label: 'IT', value: 'it' },
  { label: 'HR', value: 'hr' },
  { label: 'Finance', value: 'finance' },
]
const roleOptions = [
  { label: 'Manager', value: 'manager' },
  { label: 'Staff', value: 'staff' },
  { label: 'Director', value: 'director' },
]

const initialValues = {
  name: '',
  division: '',
  role: '',
  email: '',
  approval: '',
  messages: '',
}

const DUMMY_HISTORY = [
  { ticket: '#00125', pic: 'Dimas Adhikoro', status: 'Approved', date: '09 August 2024' },
  { ticket: '#00126', pic: 'Ananda Budi', status: 'On Progress', date: '09 August 2024' },
  { ticket: '#00127', pic: '-', status: 'New Record', date: '09 August 2024' },
  { ticket: '#00128', pic: 'Ananda Budi', status: 'Cancel', date: '09 August 2024' },
]

const RegisterForm = () => {
  const router = useRouter()
  const [errorMessage, setErrorMessage] = useState('')
  const [openHistory, setOpenHistory] = useState(false)

  const form = useForm({
    defaultValues: initialValues,
  })

  const onSave = (data: typeof initialValues) => {
    setErrorMessage('')
    console.log('Register data:', data)
    router.push('/portal/registration/finish-registration')
  }

  const columns = useMemo(
    () => [
      {
        accessorKey: 'index',
        header: 'No.',
        cell: ({ row }: any) => <Cell.Text value={`${row.index + 1}.`} />,
      },
      {
        accessorKey: 'ticket',
        header: 'Ticket Number',
        cell: ({ getValue }: any) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'pic',
        header: 'PIC IDX',
        cell: ({ getValue }: any) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: ({ getValue }: any) => <Cell.Status value={getValue()} />,
      },
      {
        accessorKey: 'date',
        header: 'Submit Date',
        cell: ({ getValue }: any) => <Cell.Text value={getValue()} />,
      },
    ],
    [],
  )

  return (
    <>
      <Form form={form} onSave={onSave} className='gap-6'>
        <div className='flex flex-col gap-4'>
          <Form.Input label='Name' name='name' placeholder='Please insert your name here' required />
          <div className='flex gap-4'>
            <Form.Select
              label='Division'
              name='division'
              options={divisionOptions}
              placeholder='Please choose division here'
              required
              className='flex-1'
            />
            <Form.Select
              label='Role'
              name='role'
              options={roleOptions}
              placeholder='Please choose role here'
              required
              className='flex-1'
            />
          </div>
          <Form.Input label='Email' name='email' placeholder='Please insert your email here' required />
          <Form.Input label='Approval' name='approval' placeholder='Please insert your approval email here' required />
          <Form.Textarea label='Messages' name='messages' placeholder='Please tell us what you need here' required />
          {errorMessage && <p className='plabs-body-regular-12 text-brand'>{errorMessage}</p>}
        </div>
        <Form.Button className='btn-brand w-full h-12'>Submit Inquiry</Form.Button>
        <button
          type='button'
          className='plabs-title-medium-16 text-greyscale-7 hover:text-greyscale-8'
          onClick={() => setOpenHistory(true)}
        >
          Request Inquiry
        </button>
      </Form>
      <Dialog open={openHistory} onOpenChange={setOpenHistory} className='max-w-[900px]'>
        <TableCard
          title='Request Data History'
          columns={columns}
          data={{ data: DUMMY_HISTORY }}
          isLoading={false}
          isServerSide={false}
          canExport={false}
          canImport={false}
          canFilter={true}
          canSearch={true}
          searchPlaceholder='Search request data history'
        />
      </Dialog>
    </>
  )
}

export default RegisterForm
