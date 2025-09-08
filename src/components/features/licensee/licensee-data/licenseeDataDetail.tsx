import { Button } from '@/components/ui/button/button'
import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import { useState } from 'react'
import { useRouter } from 'next/router'
import LicenseeDataForm from './licenseeDataForm'
import LicenseeLog from './licenseeLog'
import AddressInformationTable from './addressInformationTable'
import PicTable from './picTable'
import ReviewLog from './reviewLog'
import LicenseeProduct from './product/licenseeProduct'
import LicenseeDataDocument from './document/licenseeDataDocument'
import TerminateLicenseeDialog from '@/components/ui/dialog/terminateLicenseeDialog'
import SuspendLicenseeDialog from '@/components/ui/dialog/suspendLicenseeDialog'

const DUMMY_DATA = {
  id: 1,
  licensee_name: 'PT Bank Central Asia TBK',
  email: 'admin@bca.co.id',
  account_type: 'Company',
  company_type: 'Bank',
  domicile: 'Local',
  licensee_status: 'Licensee',
  licensee_address: 'Jl. Raya No. 123, Jakarta',
  office_phone: '021-1234567',
  mobile_phone: '081234567890',
  website: 'https://www.bca.co.id',
}

const LicenseeDataDetail = () => {
  const router = useRouter()
  const { id } = router.query
  const [isEdit, setIsEdit] = useState(false)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
  const [isTerminateDialogOpen, setIsTerminateDialogOpen] = useState(false)
  const [isSuspendDialogOpen, setIsSuspendDialogOpen] = useState(false)

  const actionButtons = (
    <div className='flex items-center gap-2'>
      {!isEdit && (
        <>
          <Button
            className='btn-outline-greyscale btn-sm whitespace-nowrap'
            icon='edit'
            onClick={() => setIsEdit(true)}
          >
            Edit Licensee Data
          </Button>
          <Button
            className='btn-outline-brand btn-sm whitespace-nowrap'
            icon={<Icons.FileCancel className='text-brand size-5' />}
            onClick={() => setIsSuspendDialogOpen(true)}
          >
            Suspend Licensee
          </Button>

          <Button
            className='btn-brand btn-sm whitespace-nowrap'
            icon={<Icons.FileCancel className='text-white size-5' />}
            onClick={() => setIsTerminateDialogOpen(true)}
          >
            Terminate Licensee
          </Button>
        </>
      )}
    </div>
  )

  return (
    <>
      <DetailCard
        title='Licensee Data'
        icon={<Icons.FolderIcon className='text-brand size-5' />}
        actionButtons={actionButtons}
      >
        <LicenseeDataForm
          onSave={() => {}}
          onCancel={() => setIsEdit(false)}
          isLoading={false}
          isSubmitting={false}
          initialValues={DUMMY_DATA}
          isEdit={isEdit}
        />
        <AddressInformationTable />
        <PicTable />
      </DetailCard>
      {!isEdit && (
        <>
          <LicenseeProduct />
          <LicenseeDataDocument />
          <ReviewLog />
          <LicenseeLog />
        </>
      )}

      <TerminateLicenseeDialog
        isOpen={isTerminateDialogOpen}
        onClose={() => setIsTerminateDialogOpen(false)}
        onTerminate={(data) => {
          console.log('Terminating licensee:', data)
          setIsTerminateDialogOpen(false)
          alert(`Licensee terminated! Termination date: ${data.terminationDate.toLocaleDateString()}`)
        }}
        licenseeName={DUMMY_DATA.licensee_name}
      />

      <SuspendLicenseeDialog
        isOpen={isSuspendDialogOpen}
        onClose={() => setIsSuspendDialogOpen(false)}
        onSuspend={(data) => {
          console.log('Suspending licensee:', data)
          setIsSuspendDialogOpen(false)
          alert(
            `Licensee suspended! Suspension period: ${data.suspendedStartDate.toLocaleDateString()} to ${data.suspendedEndDate.toLocaleDateString()}`,
          )
        }}
        licenseeName={DUMMY_DATA.licensee_name}
      />
    </>
  )
}

export default LicenseeDataDetail
