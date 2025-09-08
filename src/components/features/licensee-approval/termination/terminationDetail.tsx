import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Icons } from '@/components/ui/icons'
import Form from '@/components/ui/form'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import { Button } from '@/components/ui/button/button'
import Badge from '@/components/ui/badge'
import DetailCard from '@/components/ui/common/detailCard'
import TerminateDialog from '@/components/ui/dialog/terminateDialog'
import DeclineDialog from '@/components/ui/dialog/declineDialog'

interface TerminationDetailData {
  licenseeName: string
  product: string
  accountType: string
  companyType: string
  domicile: string
  licenseeAddress: string
  officePhone: string
  mobilePhone: string
  website: string
  productName: string
  distributionMethods: string
  redistributor: string
  nsp: string
  applicationForm: string
  terminationDateSubmit: string
  terminateLetter: string
  terminateForm: string
  notes: string
  terminationDate: string
  attachment: string
  terminationNotes: string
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

interface TerminationDetailProps {
  data?: TerminationDetailData
  onDecline?: () => void
  onTerminate?: () => void
}

const DUMMY_DATA: TerminationDetailData = {
  licenseeName: 'PT Bank Central Asia TBK',
  product: 'admin@bca.co.id',
  accountType: 'Company',
  companyType: 'Bank',
  domicile: 'Local',
  licenseeAddress: 'Jl. Setrasari Tengah no.10, Bandung, West Java, Indonesia, 40264',
  officePhone: '02123588658',
  mobilePhone: '02123588658',
  website: 'baca.co.id',
  productName: 'IDX ITCH Total View',
  distributionMethods: 'Direct Connection',
  redistributor: 'Bloomberg Finance L.P.',
  nsp: 'PT Cyberindo Aditama',
  applicationForm: 'application form.pdf',
  terminationDateSubmit: '12 June 2025',
  terminateLetter: 'terminate letter.pdf',
  terminateForm: 'terminate form.pdf',
  notes: 'I want to terminate IDX Itch total view',
  terminationDate: '09 August 2024',
  attachment: 'attachment termination.pdf',
  terminationNotes:
    'Termination of the license is set for 09 August 2024. Please ensure all necessary documentation is completed and submitted by this date. If there are any outstanding obligations or issues, they must be resolved prior to termination. For any questions or further clarifications, please contact the licensing department.',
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

const TerminationDetail = ({ data = DUMMY_DATA, onDecline, onTerminate }: TerminationDetailProps) => {
  const [openDecline, setOpenDecline] = useState(false)
  const [openTerminate, setOpenTerminate] = useState(false)

  const form = useForm({
    defaultValues: {
      licenseeName: data.licenseeName,
      product: data.product,
      accountType: data.accountType,
      companyType: data.companyType,
      domicile: data.domicile,
      licenseeAddress: data.licenseeAddress,
      officePhone: data.officePhone,
      mobilePhone: data.mobilePhone,
      website: data.website,
      productName: data.productName,
      distributionMethods: data.distributionMethods,
      redistributor: data.redistributor,
      nsp: data.nsp,
      applicationForm: data.applicationForm,
      terminationDateSubmit: data.terminationDateSubmit,
      terminateLetter: data.terminateLetter,
      terminateForm: data.terminateForm,
      notes: data.notes,
      terminationDate: data.terminationDate,
      attachment: data.attachment,
      terminationNotes: data.terminationNotes,
    },
  })

  const handleDecline = (data: { notes: string }) => {
    setOpenDecline(false)
    onDecline?.()
  }

  const handleTerminate = () => {
    setOpenTerminate(false)
    onTerminate?.()
  }

  return (
    <div className='flex flex-col gap-6'>
      {/* Licensee Information */}
      <DetailCard
        title='Licensee Information'
        icon={<Icons.ContractIcon className='text-brand size-5' />}
        badge={<Badge status='need-approval'>Need Approval</Badge>}
        actionButtons={
          <div className='flex items-center gap-3'>
            <Button type='button' className='btn-outline-brand btn-sm' onClick={() => setOpenDecline(true)}>
              Declined
            </Button>
            <Button type='button' className='btn-brand btn-sm' onClick={() => setOpenTerminate(true)}>
              Terminate
            </Button>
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
                <Form.Label tooltip='Name of the product being terminated'>Product Name</Form.Label>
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
                <Form.Label tooltip='Original application form document'>Application Form</Form.Label>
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
                  <th className='border border-greyscale-3 px-4 py-2 text-left text-sm font-medium text-greyscale-8'>
                    No.
                  </th>
                  <th className='border border-greyscale-3 px-4 py-2 text-left text-sm font-medium text-greyscale-8'>
                    Product
                  </th>
                  <th className='border border-greyscale-3 px-4 py-2 text-left text-sm font-medium text-greyscale-8'>
                    Distribution Methods
                  </th>
                  <th className='border border-greyscale-3 px-4 py-2 text-left text-sm font-medium text-greyscale-8'>
                    Type
                  </th>
                  <th className='border border-greyscale-3 px-4 py-2 text-left text-sm font-medium text-greyscale-8'>
                    Price
                  </th>
                  <th className='border border-greyscale-3 px-4 py-2 text-left text-sm font-medium text-greyscale-8'>
                    Quantity
                  </th>
                  <th className='border border-greyscale-3 px-4 py-2 text-left text-sm font-medium text-greyscale-8'>
                    Total Price
                  </th>
                </tr>
              </thead>
              <tbody>
                {DUMMY_ORDER_SUMMARY.map((item, index) => (
                  <tr key={item.id} className={index % 2 === 0 ? 'bg-white' : 'bg-greyscale-0'}>
                    <td className='border border-greyscale-3 px-4 py-2 text-sm text-greyscale-8'>{item.id}</td>
                    <td className='border border-greyscale-3 px-4 py-2 text-sm text-greyscale-8'>{item.product}</td>
                    <td className='border border-greyscale-3 px-4 py-2 text-sm text-greyscale-8'>
                      {item.distributionMethods}
                    </td>
                    <td className='border border-greyscale-3 px-4 py-2 text-sm text-greyscale-8'>{item.type}</td>
                    <td className='border border-greyscale-3 px-4 py-2 text-sm text-greyscale-8'>{item.price}</td>
                    <td className='border border-greyscale-3 px-4 py-2 text-sm text-greyscale-8'>{item.quantity}</td>
                    <td className='border border-greyscale-3 px-4 py-2 text-sm text-greyscale-8'>{item.totalPrice}</td>
                  </tr>
                ))}
                {/* Financial Summary */}
                <tr className='bg-greyscale-1'>
                  <td
                    colSpan={6}
                    className='border border-greyscale-3 px-4 py-2 text-right text-sm font-medium text-greyscale-8'
                  >
                    Subtotal
                  </td>
                  <td className='border border-greyscale-3 px-4 py-2 text-sm text-greyscale-8'>Rp 88.000.000</td>
                </tr>
                <tr className='bg-greyscale-1'>
                  <td
                    colSpan={6}
                    className='border border-greyscale-3 px-4 py-2 text-right text-sm font-medium text-greyscale-8'
                  >
                    Security Deposit
                  </td>
                  <td className='border border-greyscale-3 px-4 py-2 text-sm text-greyscale-8'>Rp 176.000.000</td>
                </tr>
                <tr className='bg-greyscale-1'>
                  <td
                    colSpan={6}
                    className='border border-greyscale-3 px-4 py-2 text-right text-sm font-medium text-greyscale-8'
                  >
                    PPN
                  </td>
                  <td className='border border-greyscale-3 px-4 py-2 text-sm text-greyscale-8'>Rp 26.400.000</td>
                </tr>
                <tr className='bg-greyscale-2'>
                  <td
                    colSpan={6}
                    className='border border-greyscale-3 px-4 py-2 text-right text-sm font-bold text-greyscale-8'
                  >
                    Total
                  </td>
                  <td className='border border-greyscale-3 px-4 py-2 text-sm font-bold text-greyscale-8'>
                    Rp 290.400.000
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </DetailCard>

      {/* Termination Information - First Instance */}
      <DetailCard title='Termination Information' icon={<Icons.ContractIcon className='text-brand size-5' />}>
        <Form form={form} onSave={() => {}}>
          <FormAccordion title='Termination Information'>
            <div className='flex flex-col gap-4'>
              {/* Termination Date Submit */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Date when termination request was submitted'>Termination Date Submit</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='terminationDateSubmit' disabled className='w-full' />
                </div>
              </div>

              {/* Terminate Letter */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Official termination letter document'>Terminate Letter</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Upload name='terminateLetter' disabled maxSize={5 * 1024 * 1024} className='w-full' />
                </div>
              </div>

              {/* Terminate Form */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Termination application form'>Terminate Form</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Upload name='terminateForm' disabled maxSize={5 * 1024 * 1024} className='w-full' />
                </div>
              </div>

              {/* Notes */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Additional notes or comments'>Notes</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='notes' disabled className='w-full' />
                </div>
              </div>
            </div>
          </FormAccordion>
        </Form>
      </DetailCard>

      {/* Termination Information - Second Instance */}
      <DetailCard title='Termination Information' icon={<Icons.ContractIcon className='text-brand size-5' />}>
        <Form form={form} onSave={() => {}}>
          <FormAccordion title='Termination Information'>
            <div className='flex flex-col gap-4'>
              {/* Termination Date */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Effective date of termination'>Termination Date</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Input name='terminationDate' disabled className='w-full' />
                </div>
              </div>

              {/* Attachment */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Additional supporting documents'>Attachment</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Upload name='attachment' disabled maxSize={5 * 1024 * 1024} className='w-full' />
                </div>
              </div>

              {/* Notes */}
              <div className='grid grid-cols-3 gap-4 items-center'>
                <Form.Label tooltip='Detailed termination notes and comments'>Notes</Form.Label>
                <div className='col-span-2 flex items-center gap-2'>
                  : <Form.Textarea name='terminationNotes' disabled rows={4} className='w-full' />
                </div>
              </div>

              {/* Action Buttons */}
              <div className='flex items-center justify-center gap-3 mt-8'>
                <Button
                  type='button'
                  className='w-full max-w-64 btn-outline-brand btn-sm'
                  onClick={() => setOpenDecline(true)}
                >
                  Declined
                </Button>
                <Button
                  type='button'
                  className='w-full max-w-64 btn-brand btn-sm'
                  onClick={() => setOpenTerminate(true)}
                >
                  Terminate
                </Button>
              </div>
            </div>
          </FormAccordion>
        </Form>
      </DetailCard>

      {/* Dialogs */}
      <DeclineDialog
        isOpen={openDecline}
        onClose={() => setOpenDecline(false)}
        onDecline={handleDecline}
        title='Declined Termination'
        description='Are you sure you want to declined this termination? This action cannot be undone.'
      />
      <TerminateDialog
        isOpen={openTerminate}
        onClose={() => setOpenTerminate(false)}
        onSubmit={handleTerminate}
        type='licensee'
        itemName={data.licenseeName}
      />
    </div>
  )
}

export default TerminationDetail
