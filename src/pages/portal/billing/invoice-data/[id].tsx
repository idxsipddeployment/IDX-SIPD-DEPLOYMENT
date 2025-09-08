import { useRouter } from 'next/router'
import { useForm } from 'react-hook-form'
import Dashboard from '@/components/ui/layout/portalDashboard'
import CardBorder from '@/components/ui/card/cardBorder'
import Form from '@/components/ui/form'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import { Icons } from '@/components/ui/icons'
import { InvoiceLogTable } from '@/components/features/portal/billing'
import { PORTAL_BILLING_DETAIL } from '@/CONSTANT/DATA/PORTAL_BILLING'
import Badge from '@/components/ui/badge'

const Page = () => {
  const router = useRouter()
  const { id } = router.query

  // In real app, fetch data based on id
  const data = PORTAL_BILLING_DETAIL

  const form = useForm({
    defaultValues: {
      licenseeName: data.licenseeName,
      periodMonth: 'April',
      periodYear: '2025',
      inputDate: data.inputDate,
      inputTime: data.inputTime,
    },
  })

  return (
    <>
      {/* Breadcrumb */}
      <div className='mb-4 text-sm text-greyscale-6'>
        <span>Billing</span> / <span>Invoice Data</span> / <span>PT Bank Central Asia TBK</span>
      </div>

      {/* Invoice Details Card */}
      <CardBorder className='w-full flex flex-col gap-6 bg-greyscale-0 mb-8'>
        {/* Header */}
        <div className='w-full flex items-center justify-between'>
          <div className='flex items-center gap-2'>
            <Icons.ContractIcon className='w-5 h-5 text-brand' />
            <div className='plabs-title-medium-16 text-greyscale-10'>Invoice Details</div>
            <Badge status='unpaid'>Unpaid</Badge>
          </div>
        </div>

        <Form form={form} onSave={() => {}}>
          <FormAccordion title='Invoice Information'>
            <div className='flex flex-col gap-4'>
              {/* Licensee Name */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Name of the licensee company'>Licensee Name</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='licenseeName' disabled className={`w-full`} />
                </div>
              </div>

              {/* Period Cycle */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Billing period cycle'>Period Cycle</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  :
                  <div className='flex items-center gap-2 w-full'>
                    <Form.Input name='periodMonth' disabled className={`flex-1`} />
                    <Form.Input name='periodYear' disabled className={`flex-1`} />
                  </div>
                </div>
              </div>

              {/* Input Date */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Date and time of input'>Input Date</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  :
                  <div className='flex items-center gap-2 w-full'>
                    <Form.Calendar name='inputDate' placeholder='Select Date' className='flex-1' disabled />
                    <Form.Time name='inputTime' placeholder='Select Time' className='flex-1' disabled />
                  </div>
                </div>
              </div>

              {/* Product Breakdown Table */}
              <div className='mt-6'>
                <div className='overflow-x-auto'>
                  <table className='w-full border-collapse border border-greyscale-3'>
                    <thead>
                      <tr className='bg-greyscale-1'>
                        <th className='border border-greyscale-3 p-3 text-left plabs-body-medium-14'>No.</th>
                        <th className='border border-greyscale-3 p-3 text-left plabs-body-medium-14'>Product</th>
                        <th className='border border-greyscale-3 p-3 text-left plabs-body-medium-14'>Type</th>
                        <th className='border border-greyscale-3 p-3 text-right plabs-body-medium-14'>Price</th>
                        <th className='border border-greyscale-3 p-3 text-center plabs-body-medium-14'>Quantity</th>
                        <th className='border border-greyscale-3 p-3 text-right plabs-body-medium-14'>Total Price</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.products.map((product, index) => (
                        <tr key={index}>
                          <td className='border border-greyscale-3 p-3 plabs-body-regular-14'>{product.no}.</td>
                          <td className='border border-greyscale-3 p-3 plabs-body-regular-14'>{product.product}</td>
                          <td className='border border-greyscale-3 p-3 plabs-body-regular-14'>{product.type}</td>
                          <td className='border border-greyscale-3 p-3 text-right plabs-body-regular-14'>
                            {product.price}
                          </td>
                          <td className='border border-greyscale-3 p-3 text-center plabs-body-regular-14'>
                            {product.quantity}
                          </td>
                          <td className='border border-greyscale-3 p-3 text-right plabs-body-regular-14'>
                            {product.totalPrice}
                          </td>
                        </tr>
                      ))}
                      <tr className='bg-greyscale-1'>
                        <td colSpan={5} className='border border-greyscale-3 p-3 text-right plabs-body-medium-14'>
                          Subtotal
                        </td>
                        <td className='border border-greyscale-3 p-3 text-right plabs-body-medium-14'>
                          {data.subtotal}
                        </td>
                      </tr>
                      <tr>
                        <td colSpan={5} className='border border-greyscale-3 p-3 text-right plabs-body-regular-14'>
                          Ppn
                        </td>
                        <td className='border border-greyscale-3 p-3 text-right plabs-body-regular-14'>{data.ppn}</td>
                      </tr>
                      <tr className='bg-greyscale-1'>
                        <td colSpan={5} className='border border-greyscale-3 p-3 text-right plabs-body-medium-14'>
                          Total
                        </td>
                        <td className='border border-greyscale-3 p-3 text-right plabs-body-medium-14'>{data.total}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </FormAccordion>
        </Form>
      </CardBorder>

      {/* Invoice Log Table */}
      <div>
        <InvoiceLogTable />
      </div>
    </>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
