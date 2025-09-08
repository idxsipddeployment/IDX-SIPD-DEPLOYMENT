import Dashboard from '@/components/ui/layout/dashboard'
import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import UserForm from '@/components/features/setting/user/userForm'

const Page = () => {
  const handleSave = (data: any) => {
    // Add your save logic here
    console.log('Saving user data:', data)
  }

  const handleCancel = () => {
    // Add your cancel logic here
    window.history.back()
  }

  return (
    <DetailCard title='User Information' icon={<Icons.UsersIcon className='text-brand size-5' />}>
      <UserForm onSave={handleSave} onCancel={handleCancel} isLoading={false} isSubmitting={false} />
    </DetailCard>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
