import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import DocumentInformationTable from './documentInformationTable'
import ApplicationInformationTable from './applicationInformationTable'

const LicenseeDataDocument = () => {
  return (
    <DetailCard title='Document' icon={<Icons.ContractIcon className='text-brand size-5' />}>
      <DocumentInformationTable />
      <ApplicationInformationTable />
    </DetailCard>
  )
}

export default LicenseeDataDocument
