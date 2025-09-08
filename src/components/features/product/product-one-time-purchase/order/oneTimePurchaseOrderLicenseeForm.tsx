import FormAccordion from '@/components/ui/accordion/formAccordion'
import { FormPassive, FormPassiveItem } from '@/components/ui/form/passive'

const OneTimePurchaseOrderLicenseeForm = () => {
  return (
    <FormAccordion title='Licensee Information'>
      <div className='flex flex-col gap-4'>
        <FormPassive label='Licensee Name'>
          <FormPassiveItem>PT Bank Central Asia TBK</FormPassiveItem>
        </FormPassive>
        <FormPassive label='Licensee Code'>
          <FormPassiveItem>VL0234</FormPassiveItem>
        </FormPassive>
        <FormPassive label='Email'>
          <FormPassiveItem>admin@bca.co.id</FormPassiveItem>
        </FormPassive>

        <FormPassive label='Account Type'>
          <FormPassiveItem>Company</FormPassiveItem>
        </FormPassive>
        <FormPassive label='Company Type'>
          <FormPassiveItem>Bank</FormPassiveItem>
        </FormPassive>
        <FormPassive label='Domicile'>
          <FormPassiveItem>Local</FormPassiveItem>
        </FormPassive>
        <FormPassive label='Licensee Address'>
          <div className='grid grid-cols-2 gap-4 col-span-2 xl:col-span-3'>
            <FormPassiveItem className='col-span-2'>Jl. Setrasari Tengah no.10</FormPassiveItem>
            <FormPassiveItem>Bandung</FormPassiveItem>
            <FormPassiveItem>West Java</FormPassiveItem>
            <FormPassiveItem>Indonesia</FormPassiveItem>
            <FormPassiveItem>40264</FormPassiveItem>
          </div>
        </FormPassive>
        <FormPassive label='Office Phone'>
          <FormPassiveItem>021-12345678</FormPassiveItem>
        </FormPassive>
        <FormPassive label='Mobile Phone'>
          <FormPassiveItem>081234567890</FormPassiveItem>
        </FormPassive>
        <FormPassive label='Website'>
          <FormPassiveItem>https://www.bca.co.id</FormPassiveItem>
        </FormPassive>
      </div>
    </FormAccordion>
  )
}

export default OneTimePurchaseOrderLicenseeForm
