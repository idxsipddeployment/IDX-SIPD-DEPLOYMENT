import FormAccordion from '@/components/ui/accordion/formAccordion'
import Badge from '@/components/ui/badge'
import { FormPassive, FormPassiveItem } from '@/components/ui/form/passive'

const OneTimePurchaseOrderInfoForm = () => {
  return (
    <FormAccordion title='Order Information'>
      <div className='flex flex-col gap-4'>
        <FormPassive label='Period'>
          <FormPassiveItem>April 2024</FormPassiveItem>
        </FormPassive>
        <FormPassive label='Terms & Conditions'>
          <FormPassiveItem>Terms of Use IDX Market Data Log</FormPassiveItem>
        </FormPassive>
        <FormPassive label='Order Date'>
          <FormPassiveItem>09 August 2024</FormPassiveItem>
        </FormPassive>
        <FormPassive label='Payment Date'>
          <FormPassiveItem>10 August 2024</FormPassiveItem>
        </FormPassive>
        <FormPassive label='Status'>
          <Badge status='done'>Paid</Badge>
        </FormPassive>
      </div>
    </FormAccordion>
  )
}

export default OneTimePurchaseOrderInfoForm
