import React from 'react'
import { 
  AccordionItem, 
  AccordionTrigger, 
  AccordionContent,  
  Accordion as ShadcnAccordion 
} from '../ui/accordion'

type Props = {
  trigger: string 
  content: string 
}

const Accordion = ({ trigger, content }: Props) => {
  return (
    <ShadcnAccordion
      type='single'
      collapsible
      className='mb-4'
    >
      <AccordionItem value='item-1'>
        <AccordionTrigger className='text-left font-bold text-lg'>
          {trigger}
        </AccordionTrigger>
        <AccordionContent className='text-gray-600'>
          {content}
        </AccordionContent>
      </AccordionItem>
    </ShadcnAccordion>
  )
}

export default Accordion