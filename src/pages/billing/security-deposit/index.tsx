import { useState } from 'react'
import Dashboard from '@/components/ui/layout/dashboard'
import BillingLayout from '@/components/features/billing/billingLayout'
import SecurityDepositTable from '@/components/features/billing/security-deposit/securityDepositTable'
import SecurityDepositLogTable from '@/components/features/billing/security-deposit/securityDepositLogTable'

const SecurityDepositPage = () => {
  const [isLoading, setIsLoading] = useState(false)

  return (
    <BillingLayout>
      <div className='flex flex-col gap-6'>
        {/* Security Deposit Table */}
        <SecurityDepositTable showWithData={true} />

        {/* Security Deposit Log Table */}
        <SecurityDepositLogTable showWithData={true} />
      </div>
    </BillingLayout>
  )
}

SecurityDepositPage.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default SecurityDepositPage
