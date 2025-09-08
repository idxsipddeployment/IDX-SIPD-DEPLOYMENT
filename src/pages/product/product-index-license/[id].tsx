import DetailCard from '@/components/ui/common/detailCard'
import { Icons } from '@/components/ui/icons'
import ProductIndexLicenseSummary from '@/components/features/product/product-index-licenses/form/productIndexLicenseSummary'
import Dashboard from '@/components/ui/layout/dashboard'
import { Button } from '@/components/ui/button/button'
import Form from '@/components/ui/form'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/router'
import { useState } from 'react'
import DeleteDialog from '@/components/ui/dialog/deleteDialog'
import ProductIndexLicenseForm from '@/components/features/product/product-index-licenses/form/productIndexLicenseForm'

const ProductIndexLicenseDetail = () => {
  const router = useRouter()
  const { id, type } = router.query
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)

  const form = useForm({
    defaultValues: {
      index_name: '',
      index_type: '',
      index_classification: '',
      index_launch_date: '',
      company_type: [],
      terms_conditions: '',
      partnership: '',
      active_fund: false,
      passive_fund: false,
    },
  })

  const isEdit = type === 'edit'

  const actionButtons = (
    <div className='flex items-center gap-2'>
      {!isEdit && (
        <>
          <Button
            className='btn-outline-greyscale btn-sm whitespace-nowrap'
            icon='edit'
            href={`/product/product-index-license/${id}?type=edit`}
          >
            Edit Product
          </Button>
          <DeleteDialog
            isOpen={isDeleteModalOpen}
            onClose={() => setIsDeleteModalOpen(false)}
            onOpen={() => setIsDeleteModalOpen(true)}
            onSubmit={() => {}}
            disabled={false}
            title='Delete Product'
            description='The product will be permanently deleted. This action cannot be recovered. Continue?'
          >
            Delete Product
          </DeleteDialog>
        </>
      )}
    </div>
  )

  if (isEdit) {
    return <ProductIndexLicenseForm initialValues={form.getValues()} />
  }

  return (
    <DetailCard
      title='Index Details'
      icon={<Icons.AssignmentAdd className='text-brand' />}
      actionButtons={actionButtons}
    >
      <Form onSave={() => {}} form={form} type='grid' disabled isLoading={false} isSubmitting={false}>
        <ProductIndexLicenseSummary form={form} />
      </Form>
    </DetailCard>
  )
}

ProductIndexLicenseDetail.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default ProductIndexLicenseDetail
