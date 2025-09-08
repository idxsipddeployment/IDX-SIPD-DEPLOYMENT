import Form from '@/components/ui/form'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import { FormPassive, FormPassiveItem } from '@/components/ui/form/passive'

const PartnershipInformationForm = ({ form }: { form: any }) => {
  return (
    <FormAccordion title='Partnership Information'>
      <div className='flex flex-col gap-4'>
        <Form.Select
          name='partnership'
          label='Partnership'
          placeholder='Select Partnership'
          tooltip='Select partnership company'
          options={[
            {
              label: 'PT Reksadana Mulia Usaha',
              value: 'PT Reksadana Mulia Usaha',
            },
          ]}
        />
        {form.watch('partnership') === 'PT Reksadana Mulia Usaha' && (
          <>
            <FormPassive label='Partnership Address'>
              <div className='col-span-2 2xl:col-span-3 grid grid-cols-2 gap-4'>
                <FormPassiveItem className='col-span-2'>Jl Setrasari Tengah no.10</FormPassiveItem>
                <FormPassiveItem className='col-span-1'>Indonesia</FormPassiveItem>
                <FormPassiveItem className='col-span-1'>West Java</FormPassiveItem>
                <FormPassiveItem className='col-span-1'>Jakarta</FormPassiveItem>
                <FormPassiveItem className='col-span-1'>40264</FormPassiveItem>
              </div>
            </FormPassive>
            <FormPassive label='Partnership NPWP'>
              <FormPassiveItem>0440 5506 6100 9000</FormPassiveItem>
            </FormPassive>
          </>
        )}
      </div>
    </FormAccordion>
  )
}

export default PartnershipInformationForm
