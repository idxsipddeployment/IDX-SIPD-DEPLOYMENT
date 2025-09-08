import { Licensee } from '@/components/features/portal/profile/details/licensee'
import { Product } from '@/components/features/portal/profile/details/product'
import { Document } from '@/components/features/portal/profile/details/document'
import { LicenseeLog } from '@/components/features/portal/profile/details/licenseeLog'
import { ReviewLog } from '@/components/features/portal/profile/details/reviewLog'
import Dashboard from '@/components/ui/layout/portalDashboard'
import { useState } from 'react'
import { Button } from '@/components/ui/button/button'
import { Icons } from '@/components/ui/icons'
import { ChangePasswordDialog } from '@/components/ui/dialog'

const Page = () => {
  const [isChangePasswordDialogOpen, setIsChangePasswordDialogOpen] = useState(false)
  const [isChangingPassword, setIsChangingPassword] = useState(false)

  const handleChangePassword = async (data: { newPassword: string; confirmPassword: string }) => {
    setIsChangingPassword(true)
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))
      console.log('Password changed:', data)
      alert('Password changed successfully!')
      setIsChangePasswordDialogOpen(false)
    } catch (error) {
      console.error('Error changing password:', error)
      alert('Failed to change password. Please try again.')
    } finally {
      setIsChangingPassword(false)
    }
  }

  return (
    <div className='space-y-6'>
      {/* Change Password Button */}
      <div className='flex justify-end'>
        <Button onClick={() => setIsChangePasswordDialogOpen(true)} className='btn-outline-brand btn-sm'>
          Change Password
        </Button>
      </div>

      <Licensee />
      <Product />
      <Document />
      <ReviewLog />
      <LicenseeLog />

      <ChangePasswordDialog
        isOpen={isChangePasswordDialogOpen}
        onClose={() => setIsChangePasswordDialogOpen(false)}
        onSubmit={handleChangePassword}
        isLoading={isChangingPassword}
      />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
