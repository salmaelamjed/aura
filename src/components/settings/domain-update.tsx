import React from 'react'
import { FieldErrors, FieldValues, UseFormRegister } from 'react-hook-form'
import FormGenerator from '../forms/form-generator'

type Props={
    name : string 
    register : UseFormRegister<FieldValues>
    errors: FieldErrors<FieldValues>
}
export const DomainUpdate = ({name, register,errors}:Props) => {
  return (
    <div className="gap-2 flex items-end pt-5 w-[400px] ">
        <FormGenerator
        label='Domain name'
        register={register}
        name='domain'
        errors={errors}
        type='text'
        inputType='input'
        placeholder={name}
        />
    </div>
  )
}

