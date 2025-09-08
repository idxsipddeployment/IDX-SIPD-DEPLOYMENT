import Form from '@/components/ui/form'
import FormAccordion from '@/components/ui/accordion/formAccordion'
import { useForm } from 'react-hook-form'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button/button'

interface ConstitutiveDocumentStepProps {
  initialValues?: any
  onSave: (data: any) => void
  onBack: () => void
  isLoading?: boolean
  isSubmitting?: boolean
}

const ConstitutiveDocumentStep = ({
  initialValues,
  onSave,
  onBack,
  isLoading = false,
  isSubmitting = false,
}: ConstitutiveDocumentStepProps) => {
  const [uploadedFiles, setUploadedFiles] = useState<{ [key: string]: File | null }>({
    latest_articles_of_association: null,
    company_deed: null,
    trade_business_license: null,
    business_identification_number: null,
    company_domicile_certificate: null,
  })

  const form = useForm({
    defaultValues: {
      documents: {},
    },
  })

  useEffect(() => {
    if (initialValues) {
      form.reset(initialValues)
      if (initialValues.documents) {
        setUploadedFiles(initialValues.documents)
      }
    }
  }, [initialValues, form])

  const handleFileUpload = (documentType: string, file: File | null) => {
    setUploadedFiles((prev) => ({
      ...prev,
      [documentType]: file,
    }))
  }

  const handleSubmit = () => {
    const data = {
      documents: uploadedFiles,
    }
    onSave(data)
  }

  const documentTypes = [
    {
      key: 'latest_articles_of_association',
      label: 'Latest Articles of Association',
      required: false,
    },
    {
      key: 'company_deed',
      label: 'Company Deed',
      required: false,
    },
    {
      key: 'trade_business_license',
      label: 'Trade Business License',
      required: false,
    },
    {
      key: 'business_identification_number',
      label: 'Business Identification Number',
      required: false,
    },
    {
      key: 'company_domicile_certificate',
      label: 'Company Domicile Certificate',
      required: false,
    },
  ]

  const FileUploadField = ({
    key,
    name,
    accept,
    maxSize,
    documentType,
    label,
    required,
  }: {
    key: string
    name: string
    accept: string
    maxSize: number
    documentType: string
    label: string
    required: boolean
  }) => {
    const file = uploadedFiles[documentType]

    return (
      <div className='grid grid-cols-3 gap-4 items-center'>
        <Form.Label required={required} tooltip={`Upload ${label.toLowerCase()}`}>
          {label}
        </Form.Label>
        <div className='col-span-2 flex items-center gap-2'>
          :
          <Form.Upload name={name} required={required} maxSize={maxSize} className='w-full' />
        </div>
      </div>
    )
  }

  return (
    <Form form={form} onSave={handleSubmit} isLoading={isLoading} isSubmitting={isSubmitting}>
      <FormAccordion title='Constitutive Document Information'>
        <div className='flex flex-col gap-4'>
          {documentTypes.map((doc) => (
            <FileUploadField
              key={doc.key}
              name={doc.key}
              accept={doc.key}
              maxSize={10 * 1024 * 1024}
              documentType={doc.key}
              label={doc.label}
              required={doc.required}
            />
          ))}
        </div>
      </FormAccordion>

      <div className='flex items-center justify-center gap-3 mt-4'>
        <Button className='w-full max-w-40 btn-outline-brand btn-sm' onClick={onBack}>
          Back
        </Button>
        <Button className='w-full max-w-40 btn-outline-brand btn-sm' onClick={handleSubmit}>
          Skip and Submit
        </Button>
        <Button className='w-full max-w-40 btn-brand btn-sm' onClick={handleSubmit}>
          Submit Registration
        </Button>
      </div>
    </Form>
  )
}

export default ConstitutiveDocumentStep
