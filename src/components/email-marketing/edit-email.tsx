'use client'
import { useEditEmail } from '@/hooks/email-marketing/use-marketing'
import React, { useEffect } from 'react'
import { FieldErrors, FieldValues, UseFormRegister, UseFormSetValue } from 'react-hook-form'
import FormGenerator from '../forms/form-generator'
import { Button } from '../ui/button'
import { Loader } from '../loader'

type Props = {
  id: string 
  onCreate: () => void // Changed: remove campaignId parameter since we already have it in the form
  register: UseFormRegister<FieldValues>
  errors: FieldErrors<FieldValues>
  setDefault: UseFormSetValue<FieldValues>
}

const EditEmail = ({ id, onCreate, register, setDefault, errors }: Props) => {
  const { loading, template } = useEditEmail(id)
  
  useEffect(() => {
    if (template) {
      try {
        // Check if template is already a JSON string
        const parsed = JSON.parse(template)
        setDefault('description', parsed)
      } catch (e) {
        // If parsing fails, it's a plain string
        console.log('Using raw template:', template)
        setDefault('description', template)
      }
    }
  }, [template, setDefault])
  
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onCreate(); // Just call onCreate, campaignId is already set in parent
      }}
      className='flex flex-col gap-3'
    >
      {loading ? (
        <div className="flex justify-center py-10">
          <Loader loading={loading}>Loading template...</Loader>
        </div>
      ) : (
        <>
          <FormGenerator
            name='description'
            label='Message'
            register={register}
            errors={errors}
            inputType='textarea'
            lines={10}
            placeholder='Your email content here...'
            type='text'
          />
          <Button 
            type="submit" 
            className='bg-purple hover:bg-purple-600'
            disabled={loading}
          >
            Save Template
          </Button>
        </>
      )}
    </form>
  )
}

export default EditEmail