import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Icons } from '@/components/ui/icons'
import Form from '@/components/ui/form'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import { Button } from '@/components/ui/button/button'
import Badge from '@/components/ui/badge'
import DetailCard from '@/components/ui/common/detailCard'
import DeclineDialog from '@/components/ui/dialog/declineDialog'
import ApproveAlertDialog from '@/components/ui/dialog/approveAlertDialog'
import RejectOrderDialog from '@/components/ui/dialog/rejectOrderDialog'

interface SubscriptionDetailData {
  licenseeName: string
  product: string
  accountType: string
  companyType: string
  domicile: string
  licenseeAddress: string
  city: string
  province: string
  country: string
  postalCode: string
  officePhone: string
  mobilePhone: string
  website: string
  productName: string
  distributionMethods: string
  redistributor: string
  nsp: string
  applicationForm: string
  picIdx: string
}

interface OrderSummaryData {
  id: string
  product: string
  distributionMethods: string
  type: string
  price: string
  quantity: number
  totalPrice: string
}

const DUMMY_DATA: SubscriptionDetailData = {
  licenseeName: 'PT Bank Central Asia TBK',
  product: 'admin@bca.co.id',
  accountType: 'Company',
  companyType: 'Bank',
  domicile: 'Local',
  licenseeAddress: 'Jl. Setrasari Tengah no.10',
  city: 'Bandung',
  province: 'West Java',
  country: 'Indonesia',
  postalCode: '40264',
  officePhone: '02123588658',
  mobilePhone: '02123588658',
  website: 'baca.co.id',
  productName: 'IDX ITCH Total View',
  distributionMethods: 'Direct Connection',
  redistributor: 'Bloomberg Finance L.P.',
  nsp: 'PT Cyberindo Aditama',
  applicationForm: 'application form.pdf',
  picIdx: 'Dimas Adhikoro',
}

const DUMMY_ORDER_SUMMARY: OrderSummaryData[] = [
  {
    id: '1',
    product: 'IDX ITCH Total View',
    distributionMethods: 'Direct Connection',
    type: 'Main Connection',
    price: 'Rp 44.000.000',
    quantity: 1,
    totalPrice: 'Rp 44.000.000',
  },
  {
    id: '2',
    product: 'IDX ITCH Total View',
    distributionMethods: 'Direct Connection',
    type: 'Additional Connection',
    price: 'Rp 22.000.000',
    quantity: 2,
    totalPrice: 'Rp 44.000.000',
  },
]

interface SubscriptionDetailProps {
  data?: SubscriptionDetailData
  onReject?: () => void
  onProcessSubscription?: () => void
}

const SubscriptionDetail = ({ data = DUMMY_DATA, onReject, onProcessSubscription }: SubscriptionDetailProps) => {
  const [openProcess, setOpenProcess] = useState(false)
  const [openRequestApproval, setOpenRequestApproval] = useState(false)
  const [openRejectOrder, setOpenRejectOrder] = useState(false)
  const [isProcessed, setIsProcessed] = useState(false)
  const [isRequested, setIsRequested] = useState(false)
  const [isRejected, setIsRejected] = useState(false)
  const [isApproved, setIsApproved] = useState(false)

  const form = useForm({
    defaultValues: {
      licenseeName: data.licenseeName,
      product: data.product,
      accountType: data.accountType,
      companyType: data.companyType,
      domicile: data.domicile,
      licenseeAddress: data.licenseeAddress,
      city: data.city,
      province: data.province,
      country: data.country,
      postalCode: data.postalCode,
      officePhone: data.officePhone,
      mobilePhone: data.mobilePhone,
      website: data.website,
      productName: data.productName,
      distributionMethods: data.distributionMethods,
      redistributor: data.redistributor,
      nsp: data.nsp,
      applicationForm: data.applicationForm,
      picIdx: data.picIdx,
      subscribeStartDate: '17 May 2025',
      billingStartDate: '17 June 2025',
      agreementLetter: '',
    },
  })

  const handleFullyReject = () => {
    setOpenRejectOrder(false)
    setIsRejected(true)
    setIsProcessed(false)
    setIsRequested(false)
    setIsApproved(false)
    // onReject?.() // Removed redirect
  }

  const handleRejectWithNotes = (data: { notes: string }) => {
    setOpenRejectOrder(false)
    setIsRejected(true)
    setIsProcessed(false)
    setIsRequested(false)
    setIsApproved(false)
    console.log('Rejected with notes:', data.notes)
    // onReject?.() // Removed redirect
  }

  const handleProcessSubscription = () => {
    setIsProcessed(true)
    setIsRequested(false)
    setIsRejected(false)
    setIsApproved(false)
    // onProcessSubscription?.() // Removed redirect
  }

  const handleRequestApproval = () => {
    setIsRequested(true)
    setIsProcessed(false)
    setIsRejected(false)
    setIsApproved(false)
    // onProcessSubscription?.() // Removed redirect
  }

  // Helper function to get current status
  const getCurrentStatus = () => {
    if (isApproved) return { status: 'approved', text: 'Approved' }
    if (isRejected) return { status: 'rejected', text: 'Rejected' }
    if (isRequested) return { status: 'requested', text: 'Requested' }
    if (isProcessed) return { status: 'on-progress', text: 'On Progress' }
    return { status: 'need-approval', text: 'Need Approval' }
  }

  const currentStatus = getCurrentStatus()

  return (
    <div className='flex flex-col gap-6'>
      {/* Licensee Information */}
      <DetailCard
        title='Licensee Information'
        icon={<Icons.ContractIcon className='text-brand size-5' />}
        badge={<Badge status={currentStatus.status}>{currentStatus.text}</Badge>}
        actionButtons={
          <div className='flex items-center gap-3'>
            <Button
              type='button'
              className='btn-outline-red btn-sm'
              onClick={() => setOpenRejectOrder(true)}
              disabled={isRejected || isApproved}
            >
              Rejected
            </Button>
            {!isProcessed && !isRequested && !isRejected && !isApproved && (
              <Button type='button' className='btn-green btn-sm' onClick={() => setOpenProcess(true)}>
                Process Subscription
              </Button>
            )}
            {isProcessed && !isRequested && !isRejected && !isApproved && (
              <Button type='button' className='btn-green btn-sm' onClick={() => setOpenRequestApproval(true)}>
                Request Approval
              </Button>
            )}
            {isRequested && !isRejected && !isApproved && (
              <Button type='button' className='btn-blue btn-sm' disabled>
                Approval Requested
              </Button>
            )}
          </div>
        }
      >
        <Form form={form} onSave={() => {}}>
          <FormAccordion title='Licensee Information'>
            <div className='flex flex-col gap-4'>
              {/* Licensee Name */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Name of the licensee company'>Licensee Name</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='licenseeName' disabled className='w-full' />
                </div>
              </div>

              {/* Product */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Product identifier or code'>Product</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='product' disabled className='w-full' />
                </div>
              </div>

              {/* Account Type */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Type of account (Company or Individual)'>Account Type</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='accountType' disabled className='w-full' />
                </div>
              </div>

              {/* Company Type */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Type of company (Bank, Securities, etc.)'>Company Type</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='companyType' disabled className='w-full' />
                </div>
              </div>

              {/* Domicile */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Domicile status (Local or Foreign)'>Domicile</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='domicile' disabled className='w-full' />
                </div>
              </div>

              {/* Address */}
              <div className='grid grid-cols-3 gap-4 items-start'>
                <Form.Label tooltip='Complete address of the licensee'>Licensee Address</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Textarea name='licenseeAddress' disabled rows={3} className='w-full' />
                </div>
              </div>

              {/* Country and Province */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <div></div>
                <div className='grid grid-cols-2 gap-2 col-span-2'>
                  <div className='flex items-center gap-2'>
                    :
                    <Form.Select
                      name='country'
                      placeholder='Indonesia'
                      disabled
                      options={[
                        { value: 'indonesia', label: 'Indonesia' },
                        { value: 'singapore', label: 'Singapore' },
                        { value: 'malaysia', label: 'Malaysia' },
                      ]}
                      className='w-full'
                    />
                  </div>
                  <Form.Select
                    name='province'
                    placeholder='DKI Jakarta'
                    disabled
                    options={[
                      { value: 'dki_jakarta', label: 'DKI Jakarta' },
                      { value: 'west_java', label: 'West Java' },
                      { value: 'central_java', label: 'Central Java' },
                    ]}
                    className='w-full'
                  />
                </div>
              </div>

              {/* City and Postal Code */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <div></div>
                <div className='flex items-center gap-2 col-span-2'>
                  :
                  <Form.Select
                    name='city'
                    placeholder='Jakarta Selatan'
                    disabled
                    options={[
                      { value: 'jakarta_selatan', label: 'Jakarta Selatan' },
                      { value: 'jakarta_pusat', label: 'Jakarta Pusat' },
                      { value: 'jakarta_utara', label: 'Jakarta Utara' },
                    ]}
                    className='w-full'
                  />
                  <Form.Select
                    name='postal_code'
                    placeholder='10310'
                    disabled
                    options={[
                      { value: '10310', label: '10310' },
                      { value: '10320', label: '10320' },
                      { value: '10330', label: '10330' },
                    ]}
                    className='w-full'
                  />
                </div>
              </div>

              {/* Office Phone */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Office phone number for contact'>Office Phone</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='officePhone' disabled className='w-full' />
                </div>
              </div>

              {/* Mobile Phone */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Mobile phone number for contact'>Mobile Phone</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='mobilePhone' disabled className='w-full' />
                </div>
              </div>

              {/* Website */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Official website of the licensee'>Website</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='website' disabled className='w-full' />
                </div>
              </div>
            </div>
          </FormAccordion>
        </Form>
      </DetailCard>

      {/* Subscription Information */}
      <DetailCard title='Subscription Information' icon={<Icons.ContractIcon className='text-brand size-5' />}>
        <Form form={form} onSave={() => {}}>
          <FormAccordion title='Subscription Information'>
            <div className='flex flex-col gap-4'>
              {/* Product Name */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Name of the product being subscribed'>Product Name</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='productName' disabled className='w-full' />
                </div>
              </div>

              {/* Distribution Methods */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Method of data distribution (Direct Connection, etc.)'>
                  Distribution Methods
                </Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='distributionMethods' disabled className='w-full' />
                </div>
              </div>

              {/* Redistributor */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Third-party redistributor if applicable'>Redistributor</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='redistributor' disabled className='w-full' />
                </div>
              </div>

              {/* NSP */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Network Service Provider'>NSP</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='nsp' disabled className='w-full' />
                </div>
              </div>

              {/* Application Form */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Subscription application form document'>Application Form</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Upload name='applicationForm' disabled maxSize={5 * 1024 * 1024} className='w-full' />
                </div>
              </div>
            </div>
          </FormAccordion>
        </Form>
      </DetailCard>

      {/* Order Summary */}
      <DetailCard title='Order Summary' icon={<Icons.ContractIcon className='text-brand size-5' />}>
        <div className='mt-6'>
          <div className='overflow-x-auto'>
            <table className='w-full border-collapse border border-greyscale-3'>
              <thead>
                <tr className='bg-greyscale-1'>
                  <th className='border border-greyscale-3 p-3 text-left plabs-body-medium-14'>No.</th>
                  <th className='border border-greyscale-3 p-3 text-left plabs-body-medium-14'>Product</th>
                  <th className='border border-greyscale-3 p-3 text-left plabs-body-medium-14'>Distribution Methods</th>
                  <th className='border border-greyscale-3 p-3 text-left plabs-body-medium-14'>Type</th>
                  <th className='border border-greyscale-3 p-3 text-right plabs-body-medium-14'>Price</th>
                  <th className='border border-greyscale-3 p-3 text-center plabs-body-medium-14'>Quantity</th>
                  <th className='border border-greyscale-3 p-3 text-right plabs-body-medium-14'>Total Price</th>
                </tr>
              </thead>
              <tbody>
                {DUMMY_ORDER_SUMMARY.map((item, index) => (
                  <tr key={index}>
                    <td className='border border-greyscale-3 p-3 plabs-body-regular-14'>{index + 1}</td>
                    <td className='border border-greyscale-3 p-3 plabs-body-regular-14'>{item.product}</td>
                    <td className='border border-greyscale-3 p-3 plabs-body-regular-14'>{item.distributionMethods}</td>
                    <td className='border border-greyscale-3 p-3 plabs-body-regular-14'>{item.type}</td>
                    <td className='border border-greyscale-3 p-3 text-right plabs-body-regular-14'>{item.price}</td>
                    <td className='border border-greyscale-3 p-3 text-center plabs-body-regular-14'>{item.quantity}</td>
                    <td className='border border-greyscale-3 p-3 text-right plabs-body-regular-14'>
                      {item.totalPrice}
                    </td>
                  </tr>
                ))}
                <tr className='bg-greyscale-1'>
                  <td colSpan={6} className='border border-greyscale-3 p-3 text-right plabs-body-medium-14'>
                    Subtotal
                  </td>
                  <td className='border border-greyscale-3 p-3 text-right plabs-body-medium-14'>Rp 88.000.000</td>
                </tr>
                <tr>
                  <td colSpan={6} className='border border-greyscale-3 p-3 text-right plabs-body-regular-14'>
                    Security Deposit
                  </td>
                  <td className='border border-greyscale-3 p-3 text-right plabs-body-regular-14'>Rp 176.000.000</td>
                </tr>
                <tr>
                  <td colSpan={6} className='border border-greyscale-3 p-3 text-right plabs-body-regular-14'>
                    PPN
                  </td>
                  <td className='border border-greyscale-3 p-3 text-right plabs-body-regular-14'>Rp 26.400.000</td>
                </tr>
                <tr className='bg-greyscale-1'>
                  <td colSpan={6} className='border border-greyscale-3 p-3 text-right plabs-body-medium-14'>
                    Total
                  </td>
                  <td className='border border-greyscale-3 p-3 text-right plabs-body-medium-14'>Rp 290.400.000</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </DetailCard>

      {/* Approval Information */}
      <DetailCard title='Approval Information' icon={<Icons.ContractIcon className='text-brand size-5' />}>
        <Form form={form} onSave={() => {}}>
          <FormAccordion title='Approval Information'>
            <div className='flex flex-col gap-4'>
              {/* PIC IDX */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Person in Charge from IDX team'>PIC IDX</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  :{' '}
                  <Form.Select
                    name='picIdx'
                    className='w-full'
                    options={[
                      { label: 'Dimas Adhikoro', value: 'Dimas Adhikoro' },
                      { label: 'Ananda Budi', value: 'Ananda Budi' },
                    ]}
                  />
                </div>
              </div>

              {/* Subscribe Start Date - Only show when processed */}
              {isProcessed && (
                <div className='grid grid-cols-3 gap-4 items-center'>
                  <Form.Label tooltip='Date when subscription will start'>Subscribe Start Date</Form.Label>
                  <div className='col-span-2 flex items-center gap-2'>
                    : <Form.Calendar name='subscribeStartDate' className='w-full' />
                  </div>
                </div>
              )}

              {/* Billing Start Date - Only show when processed */}
              {isProcessed && (
                <div className='grid grid-cols-3 gap-4 items-center'>
                  <Form.Label tooltip='Date when billing will commence'>Billing Start Date</Form.Label>
                  <div className='col-span-2 flex items-center gap-2'>
                    : <Form.Calendar name='billingStartDate' className='w-full' />
                  </div>
                </div>
              )}

              {/* Agreement Letter - Only show when processed */}
              {isProcessed && (
                <div className='grid grid-cols-3 gap-4 items-center'>
                  <Form.Label tooltip='Agreement letter document for subscription'>Agreement Letter</Form.Label>
                  <div className='col-span-2 flex items-center gap-2'>
                    : <Form.Upload name='agreementLetter' maxSize={5 * 1024 * 1024} className='w-full' />
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className='flex items-center justify-center gap-3 mt-8'>
                <Button
                  type='button'
                  className='w-full max-w-64 btn-outline-red btn-sm'
                  onClick={() => setOpenRejectOrder(true)}
                  disabled={isRejected || isApproved}
                >
                  Rejected
                </Button>
                {!isProcessed && !isRequested && !isRejected && !isApproved && (
                  <Button
                    type='button'
                    className='w-full max-w-64 btn-green btn-sm'
                    onClick={() => setOpenProcess(true)}
                  >
                    Process Subscription
                  </Button>
                )}
                {isProcessed && !isRequested && !isRejected && !isApproved && (
                  <Button
                    type='button'
                    className='w-full max-w-64 btn-green btn-sm'
                    onClick={() => setOpenRequestApproval(true)}
                  >
                    Request Approval
                  </Button>
                )}
                {isRequested && !isRejected && !isApproved && (
                  <Button type='button' className='w-full max-w-64 btn-blue btn-sm' disabled>
                    Approval Requested
                  </Button>
                )}
              </div>
            </div>
          </FormAccordion>
        </Form>
      </DetailCard>

      {/* Dialogs */}
      <RejectOrderDialog
        isOpen={openRejectOrder}
        onClose={() => setOpenRejectOrder(false)}
        onFullyReject={handleFullyReject}
        onRejectWithNotes={handleRejectWithNotes}
        title='Reject Subscription'
        description='Are you sure you want to rejected this subscription?'
      />
      <ApproveAlertDialog
        open={openProcess}
        onOpenChange={setOpenProcess}
        onApprove={handleProcessSubscription}
        confirmTitle='Process Subscription'
        confirmDesc='Are you sure you want to process this subscription?'
        approveText='Process'
        cancelText='Cancel'
        successTitle='Success - Processed'
        successDesc='Subscription has been processed successfully'
      />
      <ApproveAlertDialog
        open={openRequestApproval}
        onOpenChange={setOpenRequestApproval}
        onApprove={handleRequestApproval}
        confirmTitle='Request Approval'
        confirmDesc='Are you sure you want to request approval for this subscription?'
        approveText='Request'
        cancelText='Cancel'
        successTitle='Success - Approval Requested'
        successDesc='Approval request has been sent successfully'
      />
    </div>
  )
}

export default SubscriptionDetail
