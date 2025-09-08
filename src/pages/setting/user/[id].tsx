import Dashboard from '@/components/ui/layout/dashboard'
import { useState } from 'react'
import ChangePasswordDialog from '@/components/features/setting/user/changePasswordDialog'
import UserDetail from '@/components/features/setting/user/userDetail'

const Page = () => {
  const [openChangePassword, setOpenChangePassword] = useState(false)

  return (
    <>
      <UserDetail onEdit={() => {}} onChangePassword={() => setOpenChangePassword(true)} onDelete={() => {}} />
      <ChangePasswordDialog
        open={openChangePassword}
        onOpenChange={setOpenChangePassword}
        onSubmit={() => setOpenChangePassword(false)}
        isSubmitting={false}
      />
    </>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
