import LandingPageContentTable from '@/components/features/approval/landing-page-content/landingPageContentTable'
import LandingPageContentLog from '@/components/features/approval/landing-page-content/landingPageContetLog'
import Dashboard from '@/components/ui/layout/dashboard'

const Page = () => {
  return (
    <div className='flex flex-col gap-6'>
      <LandingPageContentTable />
      <LandingPageContentLog />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
