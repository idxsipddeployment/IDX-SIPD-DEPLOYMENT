import { useState } from 'react'
import { useForm } from 'react-hook-form'
import Dashboard from '@/components/ui/layout/dashboard'
import { Icons } from '@/components/ui/icons'
import CardBorder from '@/components/ui/card/cardBorder'
import { Button } from '@/components/ui/button/button'
import Link from 'next/link'
import { useNavigation } from '@/contexts/navigation'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import Form from '@/components/ui/form'

const DUMMY_USER_DATA = {
  id: 1,
  name: 'Alfonso Stanton-Kiehn',
  email: 'Alfonso_Stanton-Kiehn@hotmail.com',
}

interface UserEmailFormData {
  name: string
  email: string
}

const Page = () => {
  const { breadcrumbs } = useNavigation()
  const [isEditing, setIsEditing] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const currentPageTitle = breadcrumbs[breadcrumbs.length - 1]?.title || 'User Email Details'

  const form = useForm<UserEmailFormData>({
    defaultValues: {
      name: DUMMY_USER_DATA.name,
      email: DUMMY_USER_DATA.email,
    },
  })

  const handleEdit = () => {
    setIsEditing(true)
  }

  const handleCancel = () => {
    form.reset({
      name: DUMMY_USER_DATA.name,
      email: DUMMY_USER_DATA.email,
    })
    setIsEditing(false)
  }

  const handleSave = async (data: UserEmailFormData) => {
    setIsSubmitting(true)
    try {
      console.log('Saving user data:', data)
      setIsEditing(false)
    } catch (error) {
      console.error('Error saving user:', error)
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
          {!isEditing ? (
            <Button
              className='btn-outline-greyscale btn-sm'
              icon={<Icons.Edit className='w-4 h-4' />}
              iconPosition='left'
              onClick={handleEdit}
            >
              Edit User Email
            </Button>
          ) : (
            <div className='flex gap-2'>
              <Button className='btn-outline-greyscale btn-sm' onClick={handleCancel} disabled={isSubmitting}>
                Cancel
              </Button>
              <Button
                className='btn-red btn-sm'
                onClick={form.handleSubmit(handleSave)}
                disabled={isSubmitting}
                isLoading={isSubmitting}
              >
                Save Changes
              </Button>
            </div>
          )}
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
              <Form form={form} onSave={handleSave} isSubmitting={isSubmitting}>
                <div className='p-6 space-y-6'>
                  <div className='grid grid-cols-3 gap-4 items-center'>
                    <Form.Label required tooltip='Enter the user name'>
                      Name
                    </Form.Label>
                    <div className='col-span-2'>
                      <Form.Input
                        name='name'
                        placeholder='Enter user name'
                        isGrid={false}
                        disabled={!isEditing}
                        className={!isEditing ? 'bg-greyscale-2' : ''}
                      />
                    </div>
                  </div>

                  <div className='grid grid-cols-3 gap-4 items-center'>
                    <Form.Label required tooltip='Enter the email address'>
                      Email
                    </Form.Label>
                    <div className='col-span-2'>
                      <Form.Input
                        name='email'
                        type='email'
                        placeholder='Enter email address'
                        isGrid={false}
                        disabled={!isEditing}
                        className={!isEditing ? 'bg-greyscale-2' : ''}
                      />
                    </div>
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
