import { Section } from '@/components/section-label'
import UploadButton from '@/components/upload-button'
import {  MessageCircleIcon } from 'lucide-react'
import Image from 'next/image'
import React from 'react'
import { FieldErrors, FieldValues, UseFormRegister } from 'react-hook-form'


type Props={
    register : UseFormRegister<FieldValues>
    errors : FieldErrors<FieldValues>
    chatBot :{
        id : string 
        icon : string | null 
        welcomeMessage : string | null 
    } | null 
}
const EditChatbotIcon = ({register,errors,chatBot}:Props) => {
  return (
    <div className='py-5 flex flex-col gap-5 items-start '>
        <Section
        label="Chatbot icon"
        message='Change the icon for the chatbot'
        />
        <UploadButton
        label='Edit Image'
        register={register}
        errors={errors}
        classname='w-80px'
        />
        {chatBot?.icon ? (
            <div className="rounded-full overflow-hidden">
                <Image
                src={`https://5u0kesvn9y.ucarecd.net/${chatBot.icon}/`}
                alt='bot'
                width={80}
                height={80}
                />
            </div>
        ):(
            <div className="rounded-full cursor-pointer shadow-md px-6 py-6 items-center justify-center
             bg-purple-400">
                <MessageCircleIcon className='text-white' />

            </div>
        )}
      
    </div>
  )
}

export default EditChatbotIcon
