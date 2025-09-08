import { useRouter } from 'next/router'
import { useForm } from 'react-hook-form'
import { useMemo, useState } from 'react'
import CardBorder from '@/components/ui/card/cardBorder'
import Form from '@/components/ui/form'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import { Icons } from '@/components/ui/icons'
import { Button } from '@/components/ui/button/button'
import Badge from '@/components/ui/badge'
import TerminateLicenseeDialog from '@/components/ui/dialog/terminateLicenseeDialog'
import SuspendLicenseeDialog from '@/components/ui/dialog/suspendLicenseeDialog'
import ChangePasswordDialog from '@/components/ui/dialog/changePasswordDialog'
import { ColumnDef } from '@tanstack/react-table'
import Cell from '@/components/ui/table/cells'
import TableCard from '@/components/ui/table/tableCard'
import { PERSON_IN_CHARGE_RECORDS, ADDRESS_RECORDS } from '@/CONSTANT/DATA/PROFILE'

interface AddApprovalFormData {
  licenseeName: string
  licenseeCode: string
  email: string
  accountType: string
  companyType: string
  domicile: string
  licenseeAddress: string
  country: string
  city: string
  province: string
  postalCode: string
  officePhone: string
  mobilePhone: string
  website: string
  agreeToSubmit: string[]
}
export const Licensee = () => {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [openTerminate, setOpenTerminate] = useState(false)
  const [openSuspend, setOpenSuspend] = useState(false)
  const [isChangePasswordDialogOpen, setIsChangePasswordDialogOpen] = useState(false)
  const [isChangingPassword, setIsChangingPassword] = useState(false)

  const form = useForm<AddApprovalFormData>({
    defaultValues: {
      licenseeName: 'PT Bank Central Asia TBK',
      licenseeCode: 'VL0234',
      email: 'admin@bca.co.id',
      accountType: 'Company',
      companyType: 'Bank',
      domicile: 'Local',
      licenseeAddress: 'Jl. Setrasari Tengah no.10',
      country: 'Indonesia',
      city: 'Bandung',
      province: 'West Java',
      postalCode: '40264',
      officePhone: '02123588658',
      mobilePhone: '02123588658',
      website: 'bca.co.id',
      agreeToSubmit: [],
    },
  })

  const picColumns = useMemo<ColumnDef<any, any>[]>(
    () => [
      {
        accessorKey: 'no',
        header: 'No.',
        cell: ({ row }) => <Cell.Text value={`${row.index + 1}.`} />,
      },
      {
        accessorKey: 'picName',
        header: 'PIC Name',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'picPosition',
        header: 'PIC Position',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'picType',
        header: 'PIC Type',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'email',
        header: 'Email',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'mobileNumber',
        header: 'Mobile Number',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'action',
        header: 'Action',
        cell: ({ row }) => (
          <Button
            onClick={() => router.push(`/portal/profile/pic/${row.original.id}`)}
            className='p-2 text-greyscale-6 hover:text-greyscale-9'
          >
            <Icons.InfoIcon className='w-4 h-4' />
          </Button>
        ),
      },
    ],
    [router],
  )

  const addressColumns = useMemo<ColumnDef<any, any>[]>(
    () => [
      {
        accessorKey: 'no',
        header: 'No.',
        cell: ({ row }) => <Cell.Text value={`${row.index + 1}.`} />,
      },
      {
        accessorKey: 'invoiceName',
        header: 'Invoice Name',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'invoiceAddress',
        header: 'Invoice Address',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'invoiceZipCode',
        header: 'Invoice Zip Code',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'officeNumber',
        header: 'Office Number',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'mobileNumber',
        header: 'Mobile Number',
        cell: ({ getValue }) => <Cell.Text value={getValue()} />,
      },
      {
        accessorKey: 'action',
        header: 'Action',
        cell: ({ row }) => (
          <Button
            onClick={() => router.push(`/portal/profile/address/${row.original.id}`)}
            className='p-2 text-greyscale-6 hover:text-greyscale-9'
          >
            <Icons.InfoIcon className='w-4 h-4' />
          </Button>
        ),
      },
    ],
    [router],
  )

  const handleEditLicensee = () => {
    setIsEditing(!isEditing)
  }

  const handleSubmit = async (data: AddApprovalFormData) => {
    // Check if user agreed to submit
    if (!data.agreeToSubmit || data.agreeToSubmit.length === 0) {
      alert('Please agree to submit this request')
      return
    }

    setIsSubmitting(true)
    try {
      console.log('New approval request data:', data)
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))
      alert('Approval request submitted successfully!')
      router.push('/portal/record/approval')
    } catch (error) {
      console.error('Error submitting approval request:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChangePassword = async (data: { newPassword: string; confirmPassword: string }) => {
    setIsChangingPassword(true)
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))
      console.log('Password changed:', data)
      alert('Password changed successfully!')
      setIsChangePasswordDialogOpen(false)
    } catch (error) {
      console.error('Error changing password:', error)
      alert('Failed to change password. Please try again.')
    } finally {
      setIsChangingPassword(false)
    }
  }

  return (
    <CardBorder className='w-full flex flex-col gap-6 bg-greyscale-0'>
      {/* Header */}
      <div className='w-full flex items-center justify-between'>
        <div className='flex items-center gap-2'>
          <Icons.ContractIcon className='w-5 h-5 text-brand' />
          <div className='plabs-title-medium-16 text-greyscale-10'>Licensee Details</div>
          <Badge status='done'>Licensee</Badge>
        </div>
        <div className='flex items-center gap-2'>
          <Button
            onClick={handleEditLicensee}
            className='btn-outline-greyscale btn-sm'
            icon={<Icons.Edit2 className='w-4 h-4' />}
          >
            {isEditing ? 'Cancel Edit' : 'Edit Licensee'}
          </Button>
          <Button onClick={() => setIsChangePasswordDialogOpen(true)} className='btn-outline-brand btn-sm'>
            Change Password
          </Button>
          <Button
            className='btn-outline-brand btn-sm'
            icon={<Icons.FileX2 className='w-4 h-4' />}
            onClick={() => setOpenSuspend(true)}
          >
            Suspend Licensee
          </Button>
          <Button
            onClick={() => setOpenTerminate(true)}
            className='btn-brand btn-sm'
            icon={<Icons.FileX2 className='w-4 h-4' />}
          >
            Terminate Licensee
          </Button>
          <TerminateLicenseeDialog
            isOpen={openTerminate}
            onClose={() => setOpenTerminate(false)}
            onTerminate={(data) => {
              console.log('Terminating licensee:', data)
              setOpenTerminate(false)
              alert(`Licensee terminated! Termination date: ${data.terminationDate.toLocaleDateString()}`)
            }}
            licenseeName={form.getValues('licenseeName')}
          />
          <SuspendLicenseeDialog
            isOpen={openSuspend}
            onClose={() => setOpenSuspend(false)}
            onSuspend={(data) => {
              console.log('Suspending licensee:', data)
              setOpenSuspend(false)
              alert(
                `Licensee suspended! Suspension period: ${data.suspendedStartDate.toLocaleDateString()} to ${data.suspendedEndDate.toLocaleDateString()}`,
              )
            }}
            licenseeName={form.getValues('licenseeName')}
          />
          <ChangePasswordDialog
            isOpen={isChangePasswordDialogOpen}
            onClose={() => setIsChangePasswordDialogOpen(false)}
            onSubmit={handleChangePassword}
            isLoading={isChangingPassword}
          />
        </div>
      </div>

      {/* Form */}
      <Form form={form} onSave={handleSubmit}>
        <FormAccordion title='Licensee Information'>
          <div className='flex flex-col gap-4'>
            {/* Licensee Name */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Name of the licensee company'>Licensee Name</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :{' '}
                <Form.Input
                  name='licenseeName'
                  disabled={!isEditing}
                  className={!isEditing ? 'bg-greyscale-2 w-full' : 'w-full'}
                />
              </div>
            </div>

            {/* Licensee Code */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Unique code for the licensee'>Licensee Code</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :{' '}
                <Form.Input
                  name='licenseeCode'
                  disabled={!isEditing}
                  className={!isEditing ? 'bg-greyscale-2 w-full' : 'w-full'}
                />
              </div>
            </div>

            {/* Email */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Primary email address'>Email</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :{' '}
                <Form.Input
                  name='email'
                  disabled={!isEditing}
                  className={!isEditing ? 'bg-greyscale-2 w-full' : 'w-full'}
                />
              </div>
            </div>

            {/* Account Type */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Type of account'>Account Type</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :{' '}
                <Form.Input
                  name='accountType'
                  disabled={!isEditing}
                  className={!isEditing ? 'bg-greyscale-2 w-full' : 'w-full'}
                />
              </div>
            </div>

            {/* Company Type */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Type of company'>Company Type</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :{' '}
                <Form.Input
                  name='companyType'
                  disabled={!isEditing}
                  className={!isEditing ? 'bg-greyscale-2 w-full' : 'w-full'}
                />
              </div>
            </div>

            {/* Domicile */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Company domicile location'>Domicile</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :{' '}
                <Form.Input
                  name='domicile'
                  disabled={!isEditing}
                  className={!isEditing ? 'bg-greyscale-2 w-full' : 'w-full'}
                />
              </div>
            </div>

            {/* Licensee Address */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Complete address of the licensee'>Licensee Address</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :{' '}
                <Form.Input
                  name='licenseeAddress'
                  disabled={!isEditing}
                  className={!isEditing ? 'bg-greyscale-2 w-full' : 'w-full'}
                />
              </div>
            </div>

            {/* Country */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Country of residence'>Country</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :{' '}
                <Form.Input
                  name='country'
                  disabled={!isEditing}
                  className={!isEditing ? 'bg-greyscale-2 w-full' : 'w-full'}
                />
              </div>
            </div>

            {/* City, Province, Postal Code */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='City, province, and postal code'>Location Details</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :{' '}
                <div className='flex gap-2 w-full'>
                  <Form.Input
                    name='city'
                    disabled={!isEditing}
                    placeholder='City'
                    className={!isEditing ? 'bg-greyscale-2 flex-1' : 'flex-1'}
                  />
                  <Form.Input
                    name='province'
                    disabled={!isEditing}
                    placeholder='Province'
                    className={!isEditing ? 'bg-greyscale-2 flex-1' : 'flex-1'}
                  />
                  <Form.Input
                    name='postalCode'
                    disabled={!isEditing}
                    placeholder='Postal Code'
                    className={!isEditing ? 'bg-greyscale-2 flex-1' : 'flex-1'}
                  />
                </div>
              </div>
            </div>

            {/* Office Phone */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Office phone number'>Office Phone</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :{' '}
                <Form.Input
                  name='officePhone'
                  disabled={!isEditing}
                  className={!isEditing ? 'bg-greyscale-2 w-full' : 'w-full'}
                />
              </div>
            </div>

            {/* Mobile Phone */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Mobile phone number'>Mobile Phone</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :{' '}
                <Form.Input
                  name='mobilePhone'
                  disabled={!isEditing}
                  className={!isEditing ? 'bg-greyscale-2 w-full' : 'w-full'}
                />
              </div>
            </div>

            {/* Website */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='Company website URL'>Website</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :{' '}
                <Form.Input
                  name='website'
                  disabled={!isEditing}
                  className={!isEditing ? 'bg-greyscale-2 w-full' : 'w-full'}
                />
              </div>
            </div>

            {/* Buttons */}
            <div className='flex items-center justify-center gap-3 mt-4'>
              {isEditing && (
                <>
                  <Form.Button
                    type='button'
                    className='w-full max-w-40 btn-outline-brand btn-sm'
                    onClick={() => setIsEditing(false)}
                  >
                    Cancel
                  </Form.Button>
                  <Form.Button type='submit' className='w-full max-w-40 btn-brand btn-sm'>
                    Save Changes
                  </Form.Button>
                </>
              )}
            </div>
          </div>
        </FormAccordion>
      </Form>

      <TableCard
        title='Address Information'
        columns={addressColumns}
        data={{ data: ADDRESS_RECORDS }}
        isLoading={false}
        isServerSide={false}
        canExport={false}
        canImport={false}
        canFilter={false}
        canSearch={true}
        searchPlaceholder='Search address'
        isAccordion={true}
      />

      <TableCard
        title='Person in Charge Information'
        columns={picColumns}
        data={{ data: PERSON_IN_CHARGE_RECORDS }}
        isLoading={false}
        isServerSide={false}
        canExport={false}
        canImport={false}
        canFilter={false}
        canSearch={true}
        searchPlaceholder='Search person in charge'
        isAccordion={true}
      />
    </CardBorder>
  )
}
