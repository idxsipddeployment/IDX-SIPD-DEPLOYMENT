import LandingPageContentForm from '@/components/features/approval/landing-page-content/landingPageContentForm'
import Dashboard from '@/components/ui/layout/dashboard'

const Page = () => {
  return (
    <div className='flex flex-col gap-6'>
      <LandingPageContentForm />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
