import DetailCard from '@/components/ui/common/detailCard'
import SliderHeroTable from '@/components/features/cms/home/sliderHeroTable'
import Dashboard from '@/components/ui/layout/dashboard'
import { Icons } from '@/components/ui/icons'
import { Button } from '@/components/ui/button/button'

const Page = () => {
  return (
    <DetailCard
      title='Home Page Content'
      icon={<Icons.FolderIcon className='size-6 text-brand' />}
      actionButtons={
        <Button className='btn-outline-greyscale btn-sm'>
          <div className='flex items-center gap-2'>
            <Icons.EyeIcon className='size-4' />
            <span>Preview</span>
          </div>
        </Button>
      }
    >
      <SliderHeroTable />
    </DetailCard>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
