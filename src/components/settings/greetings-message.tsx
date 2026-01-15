import { Section } from '@/components/section-label'
import React from 'react'
import { FieldErrors, FieldValues, UseFormRegister } from 'react-hook-form'
import FormGenerator from '../forms/form-generator'

type Props = {
    message: string
    register: UseFormRegister<FieldValues>
    errors: FieldErrors<FieldValues>
}

const GreetingsMessage = ({ message, register, errors }: Props) => {
    return (
        <div className='flex flex-col gap-2 w-full'>
            <Section
                label='Greeting Message'
                message='Customize your welcome message'
            />
            <div className="w-full max-w-full sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-2xl">
                <FormGenerator
                    placeholder={message}
                    inputType='textarea'
                    type='text'
                    lines={2}
                    register={register}
                    errors={errors}
                    name='welcomeMessage'
                />
            </div>
        </div>
    )
}

export default GreetingsMessage