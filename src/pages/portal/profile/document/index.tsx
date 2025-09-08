import { DocumentStats } from '@/components/features/portal/document/documentStats'
import { AllDocument } from '@/components/features/portal/document/allDocument'
import { UnderReview } from '@/components/features/portal/document/underReview'
import { HistoryLog } from '@/components/features/portal/document/historyLog'
import Dashboard from '@/components/ui/layout/portalDashboard'

const DocumentPage = () => {
  return (
    <div className='space-y-6'>
      <DocumentStats />
      <AllDocument />
      <UnderReview />
      <HistoryLog />
    </div>
  )
}

DocumentPage.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default DocumentPage
