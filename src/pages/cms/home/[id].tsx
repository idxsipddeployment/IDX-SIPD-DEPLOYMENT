import Dashboard from '@/components/ui/layout/dashboard'
import SliderHeroDetail from '@/components/features/cms/home/sliderHeroDetail'

const Page = () => {
  return <SliderHeroDetail />
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
