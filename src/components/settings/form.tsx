'use client'
import { useSettings } from '@/hooks/settings/use-settings'
import { Separator } from "@/components/ui/separator"
import React from 'react'
import { DomainUpdate } from './domain-update'
import { CodeSnippet } from './code-snippet'
import { Crown } from 'lucide-react'
import EditChatbotIcon from './edit-chatbot-icon'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Loader } from '@/components/loader'

const WelcomeMessage=dynamic(
    ()=>import('./greetings-message').then((props)=>props.default),
    {
        ssr:false
    }
)
type Props={
    id : string 
    name : string 
    plan : 'STANDARD' | 'PRO' | 'ULTIMATE'
    chatBot : {
        id : string 
        icon : string | null
        welcomeMessage : string | null
    }| null
}
const SettingsForm = ({id , name , chatBot}:Props) => {
  const  {
    register,
    onUpdateSettings,
    errors,
    loading,
    onDeleteDomain,
    deleting,
  }=useSettings(id)
  
    return (
    <form 
    onSubmit={onUpdateSettings}
    className='flex flex-col gap-8 pb-10'>
      <div className="gap-3 flex flex-col ">
        <h2 className="font-bold text-2xl">
            Domain Settings
        </h2>
        <Separator orientation="horizontal"/>
        <DomainUpdate
        name={name}
        register={register}
        errors={errors}
        />
        <CodeSnippet id={id}/>
        
      </div>
       <div className="flex-col flex gap-3 mt-5">
        <div className="gap-4 flex items-center">
            <h2 className="font-bold text-2xl">Chatbot Settings</h2>
            <div className="flex items-center gap-1 bg-orange-100 text-orange-700 rounded-full px-3 py-1 text-xs font-bold">
            <Crown className="w-4 h-4" />
            Premium
          </div>
        </div>
        <Separator orientation='horizontal'/>
        <div className="grid grid-cols-1 justify-between md:grid-cols-2 gap-10 ">
           <div className="col-span-1 flex flex-col gap-5">
             <EditChatbotIcon
             chatBot={chatBot}
             register={register}
             errors={errors}
             />

              <WelcomeMessage
              message={chatBot?.welcomeMessage as string}
             register={register}
             errors={errors}
             />
            </div> 
            <div className="col-span-1 relative">
              <Image
              src={'/images/phone.png'}
              className='sticky top-0'
              alt='bot-ui'
              width={250}
              height={250}
              />
            </div>
        </div>
       </div>
       <div className="flex gap-5 justify-end">
        <Button
        onClick={onDeleteDomain}
        variant='destructive'
        type='button'
        className='px-10 h-[50px]'
        >
          <Loader loading={deleting}>Delete Domain</Loader>
        </Button>
        <Button
        type='submit'
        className='w-[100px] h-[50px] bg-purple hover:bg-purple-600'
        >
          <Loader loading={loading} >Save </Loader>
        </Button>
       </div>
    </form>

  )
}

export default SettingsForm
