import { DocumentDetailInfo } from '@/components/features/portal/document/documentDetailInfo'
import { DocumentInquiryLog } from '@/components/features/portal/document/documentInquiryLog'
import Dashboard from '@/components/ui/layout/portalDashboard'

const DocumentDetailPage = () => {
  return (
    <div className='space-y-6'>
      <DocumentDetailInfo />
      <DocumentInquiryLog />
    </div>
  )
}

DocumentDetailPage.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default DocumentDetailPage
