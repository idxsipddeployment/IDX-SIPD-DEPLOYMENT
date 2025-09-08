import ProductIndexLicense from '@/components/features/product/product-index-licenses/form/productIndexLicenseForm'
import Dashboard from '@/components/ui/layout/dashboard'

const Page = () => {
  return (
    <div className='flex flex-col gap-6'>
      <ProductIndexLicense />
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
