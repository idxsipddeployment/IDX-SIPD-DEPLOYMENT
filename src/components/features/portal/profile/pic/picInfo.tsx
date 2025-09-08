import { useForm } from 'react-hook-form'
import { useState } from 'react'
import CardBorder from '@/components/ui/card/cardBorder'
import Form from '@/components/ui/form'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import { Icons } from '@/components/ui/icons'
import { Button } from '@/components/ui/button/button'

interface PicFormData {
  picName: string
  picPosition: string
  picType: string
  invoiceAddress: string
  city: string
  province: string
  country: string
  postalCode: string
  picEmail: string
  picOfficePhone: string
  picMobilePhone: string
}

export const PicInfo = () => {
  const [isEditing, setIsEditing] = useState(false)

  const picForm = useForm<PicFormData>({
    defaultValues: {
      picName: 'Elly Natalia',
      picPosition: '-',
      picType: 'Main PIC (Coordinator)',
      invoiceAddress: 'Jl. Setrasari Tengah no.10',
      city: 'Bandung',
      province: 'West Java',
      country: 'Indonesia',
      postalCode: '40264',
      picEmail: 'admin@bca.co.id',
      picOfficePhone: 'Indonesia (+62)',
      picMobilePhone: 'Indonesia (+62)',
    },
  })

  const handleEditPic = () => {
    setIsEditing(!isEditing)
  }

  const handlePicSubmit = async (data: PicFormData) => {
    console.log('PIC data:', data)
  }

  return (
    <CardBorder className='w-full flex flex-col gap-6 bg-greyscale-0'>
      {/* Header */}
      <div className='w-full flex items-center justify-between'>
        <div className='flex items-center gap-2'>
          <Icons.ContractIcon className='w-5 h-5 text-brand' />
          <div className='plabs-title-medium-16 text-greyscale-10'>Person in Charge Details</div>
        </div>
        <div className='flex items-center gap-2'>
          <Button
            onClick={handleEditPic}
            className='btn-outline-greyscale btn-sm'
            icon={<Icons.Edit2 className='w-4 h-4' />}
          >
            {isEditing ? 'Cancel Edit' : 'Edit Person in Charge'}
          </Button>
        </div>
      </div>

      {/* PIC Information Form */}
      <Form form={picForm} onSave={handlePicSubmit}>
        <FormAccordion title='Person in Charge Information'>
          <div className='flex flex-col gap-4'>
            {/* PIC Name */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='The name of the person in charge'>PIC Name</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :{' '}
                <Form.Input
                  name='picName'
                  disabled={!isEditing}
                  className={!isEditing ? 'bg-greyscale-2 w-full' : 'w-full'}
                />
              </div>
            </div>

            {/* PIC Position */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='The position of the person in charge'>PIC Position</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :{' '}
                <Form.Input
                  name='picPosition'
                  disabled={!isEditing}
                  className={!isEditing ? 'bg-greyscale-2 w-full' : 'w-full'}
                />
              </div>
            </div>

            {/* PIC Type */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='The type of person in charge'>PIC Type</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :{' '}
                <Form.Input
                  name='picType'
                  disabled={!isEditing}
                  className={!isEditing ? 'bg-greyscale-2 w-full' : 'w-full'}
                />
              </div>
            </div>

            {/* Invoice Address */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='The invoice address'>Invoice Address</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :{' '}
                <Form.Input
                  name='invoiceAddress'
                  disabled={!isEditing}
                  className={!isEditing ? 'bg-greyscale-2 w-full' : 'w-full'}
                />
              </div>
            </div>

            {/* City, Province, Country */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <label></label>
              <div className='col-span-2 flex items-center gap-2'>
                :{' '}
                <div className='flex gap-2 w-full'>
                  <Form.Input
                    name='city'
                    disabled={!isEditing}
                    placeholder='City'
                    className={!isEditing ? 'bg-greyscale-2 flex-1' : 'flex-1'}
                  />
                  <Form.Input
                    name='province'
                    disabled={!isEditing}
                    placeholder='Province'
                    className={!isEditing ? 'bg-greyscale-2 flex-1' : 'flex-1'}
                  />
                  <Form.Input
                    name='country'
                    disabled={!isEditing}
                    placeholder='Country'
                    className={!isEditing ? 'bg-greyscale-2 flex-1' : 'flex-1'}
                  />
                </div>
              </div>
            </div>

            {/* Postal Code */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <label></label>
              <div className='col-span-2 flex items-center gap-2'>
                :{' '}
                <Form.Input
                  name='postalCode'
                  disabled={!isEditing}
                  className={!isEditing ? 'bg-greyscale-2 w-full' : 'w-full'}
                />
              </div>
            </div>

            {/* PIC Email */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='The email of the person in charge'>PIC Email</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :{' '}
                <Form.Input
                  name='picEmail'
                  disabled={!isEditing}
                  className={!isEditing ? 'bg-greyscale-2 w-full' : 'w-full'}
                />
              </div>
            </div>

            {/* PIC Office Phone */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='The office phone of the person in charge'>PIC Office Phone</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :{' '}
                <Form.Input
                  name='picOfficePhone'
                  disabled={!isEditing}
                  className={!isEditing ? 'bg-greyscale-2 w-full' : 'w-full'}
                />
              </div>
            </div>

            {/* PIC Mobile Phone */}
            <div className='grid grid-cols-3 gap-4 items-center'>
              <Form.Label tooltip='The mobile phone of the person in charge'>PIC Mobile Phone</Form.Label>
              <div className='col-span-2 flex items-center gap-2'>
                :{' '}
                <Form.Input
                  name='picMobilePhone'
                  disabled={!isEditing}
                  className={!isEditing ? 'bg-greyscale-2 w-full' : 'w-full'}
                />
              </div>
            </div>

            {/* Buttons */}
            <div className='flex items-center justify-center gap-3 mt-4'>
              {isEditing && (
                <>
                  <Form.Button
                    type='button'
                    className='w-full max-w-40 btn-outline-brand btn-sm'
                    onClick={() => setIsEditing(false)}
                  >
                    Cancel
                  </Form.Button>
                  <Form.Button type='submit' className='w-full max-w-40 btn-brand btn-sm'>
                    Save Changes
                  </Form.Button>
                </>
              )}
            </div>
          </div>
        </FormAccordion>
      </Form>
    </CardBorder>
  )
}
