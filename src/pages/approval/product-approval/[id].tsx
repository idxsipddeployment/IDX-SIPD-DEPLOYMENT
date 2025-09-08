import ProductApprovalForm from '@/components/features/approval/product-approval/productApprovalForm'
import Dashboard from '@/components/ui/layout/dashboard'

const Page = () => {
  return (
    <div className='flex flex-col gap-6'>
      <ProductApprovalForm />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
