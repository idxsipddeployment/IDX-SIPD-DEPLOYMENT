import Form from '@/components/ui/form'
import { useForm } from 'react-hook-form'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import { useEffect, useMemo } from 'react'
import { GLOBAL_PLACEHOLDER } from '@/CONSTANT/PLACEHOLDERS/GLOBAL_PLACEHOLDER'
import FormSubtitle from '@/components/ui/form/title'
import Image from 'next/image'

const SliderHeroForm = ({
  initialValues,
  isEdit,
  isSubmitting,
  isLoading,
  onCancel,
  onSave,
}: {
  initialValues?: any
  isEdit?: boolean
  isSubmitting?: boolean
  isLoading?: boolean
  onCancel?: () => void
  onSave: (data: any) => void
}) => {
  const form = useForm({
    defaultValues: {
      hero_content_status: false,
      cta_visible: false,
      cta_link: '',
      desktop_hero_image: '',
      mobile_hero_image: '',
      headline_indonesia: '',
      body_indonesia: '',
      cta_text_indonesia: '',
      headline_english: '',
      body_english: '',
      cta_text_english: '',
    },
  })

  useEffect(() => {
    if (initialValues) {
      form.reset(initialValues)
    }
  }, [initialValues])

  const canEdit = useMemo(() => {
    if (!initialValues) return true
    return isEdit
  }, [initialValues, isEdit])

  return (
    <Form onSave={onSave} form={form} type='grid' disabled={!canEdit} isLoading={isLoading} isSubmitting={isSubmitting}>
      <FormAccordion title='Content Information'>
        <div className='flex flex-col gap-4'>
          <Form.Switch
            name='hero_content_status'
            label='Hero Content Status'
            tooltip='Enable or disable hero content display'
          />
          <Form.Switch name='cta_visible' label='CTA Visible' tooltip='Show or hide call-to-action button' />
          <Form.Input
            name='cta_link'
            label='CTA Link'
            placeholder='Enter CTA Link'
            tooltip='URL for the call-to-action button'
          />
          <Form.Upload
            name='desktop_hero_image'
            label='Desktop Hero Image'
            placeholder='Upload Hero Image'
            tooltip='Hero image for desktop view'
          />
          <Form.Upload
            name='mobile_hero_image'
            label='Mobile Hero Image'
            placeholder='Upload Hero Image'
            tooltip='Hero image for mobile view'
          />
          <FormSubtitle className='bg-brand-0 border-none'>
            <div className='flex items-center gap-2'>
              <Image src='/indonesia_flag.svg' alt='Indonesia' width={16} height={16} className='rounded-full' />
              <span>Indonesia</span>
            </div>
          </FormSubtitle>
          <Form.Input
            name='headline_indonesia'
            label='Headline'
            placeholder='Enter Headline'
            tooltip='Main headline text in Indonesian'
          />
          <Form.Input
            name='body_indonesia'
            label='Body Text'
            placeholder='Enter Body Text'
            tooltip='Body content text in Indonesian'
          />
          <Form.Input
            name='cta_text_indonesia'
            label='CTA Text'
            placeholder='Enter CTA Text'
            tooltip='Call-to-action button text in Indonesian'
          />
          <FormSubtitle className='bg-brand-0 border-none'>
            <div className='flex items-center gap-2'>
              <Image src='/english_flag.svg' alt='English' width={16} height={16} className='rounded-full' />
              <span>English</span>
            </div>
          </FormSubtitle>
          <Form.Input
            name='headline_english'
            label='Headline'
            placeholder='Enter Headline'
            tooltip='Main headline text in English'
          />
          <Form.Input
            name='body_english'
            label='Body Text'
            placeholder='Enter Body Text'
            tooltip='Body content text in English'
          />
          <Form.Input
            name='cta_text_english'
            label='CTA Text'
            placeholder='Enter CTA Text'
            tooltip='Call-to-action button text in English'
          />
        </div>
      </FormAccordion>

      <div className='flex items-center justify-center gap-3 mt-6'>
        {canEdit && (
          <Form.Button className='w-full max-w-64 btn-outline-brand btn-sm' type='button' onClick={onCancel}>
            {GLOBAL_PLACEHOLDER.CANCEL}
          </Form.Button>
        )}
        {((!!initialValues && canEdit) || !initialValues) && (
          <Form.Button
            className='w-full max-w-64 btn-brand btn-sm'
            type='submit'
            onClick={() => form.handleSubmit(onSave)()}
          >
            {GLOBAL_PLACEHOLDER.SAVE_DATA}
          </Form.Button>
        )}
      </div>
    </Form>
  )
}

export default SliderHeroForm
