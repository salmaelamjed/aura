import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import React from 'react'
import { FieldErrors, FieldValues, UseFormRegister } from 'react-hook-form'
import { ErrorMessage } from '@hookform/error-message'
import { Textarea } from '@/components/ui/textarea'

type Props = {
  type: 'text' | 'email' | 'password'
  inputType: 'select' | 'input' | 'textarea'
  options?: { value: string; label: string; id: string }[]
  placeholder: string
  label?: string
  name: string
  lines?: number
  form?: string
  register: UseFormRegister<FieldValues>
  errors: FieldErrors<FieldValues>
  defaultValue?: string 
}

const FormGenerator = ({
  type,
  inputType,
  options,
  placeholder,
  label,
  name,
  lines,
  form,
  register,
  errors,
  defaultValue
}: Props) => {
  switch(inputType) {
    case 'input':
      return (
        <Label htmlFor={`input-${name}`}>
          {label}
          <Input
            className="outline-none ring-0 focus-visible:ring-0 focus-visible:ring-offset-0 border-gray-300 focus:border-gray-400 mt-2"
            id={`input-${name}`}
            type={type}
            placeholder={placeholder}
            form={form}
            defaultValue={defaultValue}
            {...register(name)}
          />
          <ErrorMessage
            errors={errors}
            name={name}
            render={({ message }) => (
              <p className="text-red-400 mt-2">
                {message === 'Required' ? 'Ce champ est requis' : message}
              </p>
            )}
          />
        </Label>
      )
    case 'select':
      return (
        <Label htmlFor={`select-${name}`}>
          {label}
          <select
            form={form}
            id={`select-${name}`}
            defaultValue={defaultValue}
            className="w-full px-3 py-2 border rounded-md mt-2"
            {...register(name)}
          >
            <option value="">Sélectionner...</option>
            {options?.map((option) => (
              <option value={option.value} key={option.id}>
                {option.label}
              </option>
            ))}
          </select>
          <ErrorMessage
            errors={errors}
            name={name}
            render={({ message }) => (
              <p className="text-red-400 mt-2">
                {message === "Required" ? "Ce champ est requis" : message}
              </p>
            )}
          />
        </Label>
      )
    case 'textarea':
      return (
        <Label className="flex flex-col gap-2" htmlFor={`textarea-${name}`}>
          {label}
          <Textarea
            placeholder={placeholder}
            defaultValue={defaultValue} 
            {...register(name)}
            rows={lines || 3}
            className='outline-none ring-0 focus-visible:ring-0 focus-visible:ring-offset-0 border-gray-300 focus:border-gray-400 mt-1'
          />
          <ErrorMessage
            errors={errors}
            name={name}
            render={({ message }) => (
              <p className="text-red-400 mt-2">
                {message === 'Required' ? 'Ce champ est requis' : message}
              </p>
            )}
          />
        </Label>
      )  
    default: 
      return <div>Type de champ non supporté</div>
  }
}

export default FormGenerator