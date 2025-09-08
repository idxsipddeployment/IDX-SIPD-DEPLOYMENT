import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '.'

interface FormAccordionProps {
  title: string
  children: any
}

const FormAccordion = ({ title, children }: FormAccordionProps) => {
  return (
    <Accordion type='single' collapsible defaultValue='document-info'>
      <AccordionItem value='document-info' className='border-none'>
        <AccordionTrigger
          className='p-3 hover:no-underline rounded-md text-white pr-4 plabs-title-medium-20'
          style={{ background: 'linear-gradient(90deg, #A33333 0%, #521A1A 100%)' }}
        >
          {title}
        </AccordionTrigger>
        <AccordionContent className='pt-6 pb-0'>{children}</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}

export default FormAccordion
