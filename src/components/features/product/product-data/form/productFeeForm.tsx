import Form from '@/components/ui/form'
import FormSubtitle from '@/components/ui/form/title'

const ProductFeeForm = ({ tierNumber, name, disabled }: { tierNumber?: number; name: string; disabled?: boolean }) => {
  return (
    <div className='flex flex-col gap-4'>
      {!!tierNumber && <FormSubtitle>{`Tier ${tierNumber}`}</FormSubtitle>}
      <Form.Switch
        name={`${name}.custom_fee`}
        label='Custom Fee'
        disabled={disabled}
        tooltip='Enable or disable custom fee'
      />
      <Form.MultipleCurrency
        name={`${name}.main_connection_fee`}
        label='Main Connection Fee'
        currencies={['IDR', 'USD']}
        placeholder='0'
        disabled={disabled}
        tooltip='Main connection fee in multiple currencies'
      />
      <Form.MultipleCurrency
        name={`${name}.additional_connection_fee`}
        label='Additional Connection Fee'
        currencies={['IDR', 'USD']}
        placeholder='0'
        disabled={disabled}
        tooltip='Additional connection fee in multiple currencies'
      />
    </div>
  )
}

export default ProductFeeForm
