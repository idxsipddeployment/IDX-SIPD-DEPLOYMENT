import DetailCard from '@/components/ui/common/detailCard'
import Dashboard from '@/components/ui/layout/dashboard'
import SliderHeroForm from '@/components/features/cms/home/sliderHeroForm'
import { Icons } from '@/components/ui/icons'
import { useRouter } from 'next/router'

const AddSlider = () => {
  const router = useRouter()

  return (
    <DetailCard title='Add Home Page Content' icon={<Icons.FolderIcon className='size-6 text-brand' />}>
      <SliderHeroForm onSave={() => {}} onCancel={() => router.push('/cms/home')} />
    </DetailCard>
  )
}

AddSlider.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default AddSlider
