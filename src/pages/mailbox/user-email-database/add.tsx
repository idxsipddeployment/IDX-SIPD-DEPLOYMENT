import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/router'
import Dashboard from '@/components/ui/layout/dashboard'
import { Icons } from '@/components/ui/icons'
import CardBorder from '@/components/ui/card/cardBorder'
import Link from 'next/link'
import { useNavigation } from '@/contexts/navigation'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import Form from '@/components/ui/form'

interface UserEmailFormData {
  name: string
  email: string
  inputType: 'manual' | 'upload'
  file?: File
}

const Page = () => {
  const router = useRouter()
  const { breadcrumbs } = useNavigation()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const currentPageTitle = breadcrumbs[breadcrumbs.length - 1]?.title || 'Add New User Email'

  const form = useForm<UserEmailFormData>({
    defaultValues: {
      name: '',
      email: '',
    },
  })

  const handleSubmit = async (data: UserEmailFormData) => {
    setIsSubmitting(true)
    try {
      console.log('Adding new user:', { name: data.name, email: data.email })
      router.push('/mailbox/user-email-database')
    } catch (error) {
      console.error('Error adding user email:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className='flex flex-col gap-6'>
      <div className='flex items-center gap-6'>
        <Link href='/mailbox/user-email-database' className='flex items-center gap-2'>
          <Icons.ArrowLeft className='size-4 text-greyscale-6' />
          <span className='plabs-body-medium-14 text-greyscale-6'>Back to User Email Database</span>
        </Link>
      </div>

      <CardBorder className='w-full space-y-6 bg-greyscale-0'>
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-2'>
            <Icons.ContractIcon className='text-brand size-5' />
            <span className='plabs-body-semibold-14 text-brand'>{currentPageTitle}</span>
          </div>
        </div>

        <Accordion type='single' collapsible defaultValue='user-details'>
          <AccordionItem value='user-details' className='border-none'>
            <AccordionTrigger
              className='p-0 hover:no-underline rounded-md text-white pr-4'
              style={{ background: 'linear-gradient(90deg, #A33333 0%, #521A1A 100%)' }}
            >
              <div className='w-full flex items-center justify-between text-white p-4 rounded-lg'>
                <h2 className='plabs-title-semibold-16'>User Email Details Information</h2>
              </div>
            </AccordionTrigger>
            <AccordionContent className='pt-6 pb-0'>
              <Form form={form} onSave={handleSubmit} isSubmitting={isSubmitting}>
                <div className='space-y-6'>
                  <div className='grid grid-cols-3 gap-4 items-center'>
                    <Form.Label required tooltip='Enter the user name'>
                      Name
                    </Form.Label>
                    <div className='col-span-2'>
                      <Form.Input name='name' placeholder='Enter user name' isGrid={false} />
                    </div>
                  </div>

                  <div className='grid grid-cols-3 gap-4 items-center'>
                    <Form.Label required tooltip='Enter the email address'>
                      Email
                    </Form.Label>
                    <div className='col-span-2'>
                      <Form.Input name='email' type='email' placeholder='Enter email address' isGrid={false} />
                    </div>
                  </div>

                  <div className='flex justify-end gap-3 pt-4'>
                    <Link
                      href='/mailbox/user-email-database'
                      className='btn-outline-greyscale h-10 px-6 flex items-center justify-center'
                    >
                      Cancel
                    </Link>
                    <Form.Button type='submit' className='btn-red h-10 px-6' disabled={isSubmitting}>
                      {isSubmitting ? 'Adding...' : 'Add User Email'}
                    </Form.Button>
                  </div>
                </div>
              </Form>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </CardBorder>
    </div>
  )
}

Page.getLayout = function getLayout(page: any) {
  return <Dashboard>{page}</Dashboard>
}

export default Page
