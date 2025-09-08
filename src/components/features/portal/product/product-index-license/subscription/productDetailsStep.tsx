import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import Form from '@/components/ui/form'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import { Icons } from '@/components/ui/icons'
import { Button } from '@/components/ui/button/button'
import { PRODUCT_INDEX_LICENSE_SUBSCRIPTION_FORM_DATA } from '@/CONSTANT/DATA/PRODUCT_INDEX_LICENSE'

interface Product {
  id: string
  indexLicenseType: string
  productName: string
}

interface ProductDetailsStepProps {
  initialValues?: any
  onSave: (data: any) => void
  onCancel: () => void
  isSubmitting?: boolean
}

const ProductDetailsStep = ({ initialValues, onSave, onCancel, isSubmitting = false }: ProductDetailsStepProps) => {
  const [productForms, setProductForms] = useState<number[]>([0, 1]) // Array of form indices

  const form = useForm({
    defaultValues: {} as any,
  })

  useEffect(() => {
    if (initialValues?.products) {
      const products = initialValues.products
      setProductForms(products.map((_: any, index: number) => index))

      // Set form values for each product
      const formValues: any = {}
      products.forEach((product: any, index: number) => {
        formValues[`product_${index}_indexLicenseType`] = product.indexLicenseType
        formValues[`product_${index}_productName`] = product.productName
      })
      form.reset(formValues)
    } else {
      // Initialize forms with default values
      productForms.forEach((_, index) => {
        form.setValue(`product_${index}_indexLicenseType` as any, '')
        form.setValue(`product_${index}_productName` as any, '')
      })
    }
  }, [initialValues, form])

  // Watch for index license type changes and reset product name
  useEffect(() => {
    const subscription = form.watch((value, { name }) => {
      if (name && name.includes('indexLicenseType')) {
        const formIndex = name.split('_')[1]
        const productNameField = `product_${formIndex}_productName`
        form.setValue(productNameField as any, '')
      }
    })
    return () => subscription.unsubscribe()
  }, [form])

  const handleSubmit = () => {
    const formData = form.getValues() as any
    const products: Product[] = []

    productForms.forEach((_, index) => {
      const productData: Product = {
        id: (index + 1).toString(),
        indexLicenseType: formData[`product_${index}_indexLicenseType`] || '',
        productName: formData[`product_${index}_productName`] || '',
      }

      // Only add if product has data
      if (productData.indexLicenseType || productData.productName) {
        products.push(productData)
      }
    })

    onSave({ products })
  }

  const addMoreProduct = () => {
    const newIndex = productForms.length
    setProductForms((prev) => [...prev, newIndex])

    // Add default values for new form
    form.setValue(`product_${newIndex}_indexLicenseType` as any, '')
    form.setValue(`product_${newIndex}_productName` as any, '')
  }

  const getProductNameOptions = (indexLicenseType: string) => {
    if (!indexLicenseType) return []
    return (
      PRODUCT_INDEX_LICENSE_SUBSCRIPTION_FORM_DATA.productNames[
        indexLicenseType as keyof typeof PRODUCT_INDEX_LICENSE_SUBSCRIPTION_FORM_DATA.productNames
      ] || []
    )
  }

  const renderProductForm = (formIndex: number, actualIndex: number) => {
    const currentIndexLicenseType = form.watch(`product_${formIndex}_indexLicenseType`)

    return (
      <div key={formIndex} className='border-b border-gray-200 last:border-b-0 pb-4'>
        <h3 className='plabs-title-medium-14 text-red-600 mb-4'>Product {actualIndex + 1}</h3>

        <div className='flex flex-col gap-4'>
          {/* Index License Type */}
          <div className='grid grid-cols-3 gap-4 items-center'>
            <Form.Label required tooltip='Select the index license type'>
              Index License Type
            </Form.Label>
            <div className='col-span-2 flex items-center gap-2'>
              :
              <Form.Select
                name={`product_${formIndex}_indexLicenseType`}
                placeholder='Select index license type'
                options={PRODUCT_INDEX_LICENSE_SUBSCRIPTION_FORM_DATA.indexLicenseTypes}
                className='w-full'
              />
            </div>
          </div>

          {/* Product Name */}
          <div className='grid grid-cols-3 gap-4 items-center'>
            <Form.Label required tooltip='Select the product name'>
              Product Name
            </Form.Label>
            <div className='col-span-2 flex items-center gap-2'>
              :
              <Form.Select
                name={`product_${formIndex}_productName`}
                placeholder='Select product name'
                options={getProductNameOptions(currentIndexLicenseType || '')}
                className='w-full'
              />
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <Form form={form} onSave={handleSubmit} isSubmitting={isSubmitting}>
      {/* Subscription Information */}
      <FormAccordion title='Subscription Information'>
        <div className='flex flex-col gap-4'>
          {/* Render all product forms */}
          {productForms.map((formIndex, actualIndex) => renderProductForm(formIndex, actualIndex))}

          {/* Add More Product Button */}
          <div className='flex justify-center'>
            <Button
              type='button'
              className='flex items-center gap-2 text-greyscale-6'
              onClick={addMoreProduct}
              icon={<Icons.Plus className='w-4 h-4' />}
            >
              Add More Product
            </Button>
          </div>
        </div>
      </FormAccordion>

      {/* Action Buttons */}
      <div className='flex items-center justify-center gap-3 mt-4'>
        <Form.Button type='button' className='w-full max-w-40 btn-outline-brand btn-sm' onClick={onCancel}>
          Cancel
        </Form.Button>
        <Form.Button type='submit' className='w-full max-w-40 btn-brand btn-sm'>
          Next
        </Form.Button>
      </div>
    </Form>
  )
}

export default ProductDetailsStep
