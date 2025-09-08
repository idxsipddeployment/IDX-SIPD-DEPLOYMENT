import Dashboard from '@/components/ui/layout/dashboard'
import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import RoleForm, { DEFAULT_PERMISSIONS, Permission } from '@/components/features/setting/role/roleForm'
import { useState } from 'react'

const Page = () => {
  const [permissions, setPermissions] = useState<Permission[]>(DEFAULT_PERMISSIONS)

  const handleSave = (data: any) => {
    // Add your save logic here
    console.log('Saving role:', data)
  }

  const handleCancel = () => {
    window.history.back()
  }

  return (
    <DetailCard title='Add Role' icon={<Icons.FolderIcon className='text-brand' />}>
      <RoleForm
        onSave={handleSave}
        onCancel={handleCancel}
        isLoading={false}
        isSubmitting={false}
        isEdit={false}
        permissions={permissions}
        setPermissions={setPermissions}
      />
    </DetailCard>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
