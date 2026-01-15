'use client'
import useSideBar from '@/context/use-sidebar'
import React from 'react'
import { Loader } from '../loader'
import { Switch } from '../ui/switch'

const BreadCrumb = () => {

  const {chatRoom,onActivateRrealtime,page,realtime,loading}=useSideBar()
  return (
    <div
    className='flex flex-col'>
        <div className="flex gap-5 items-center">
            <h2 className="text-3xl font-bold capitalize">
                {page}
            </h2>
            {page === 'conversation' && chatRoom && (
              <Loader
              loading={loading}
              className="p-0 inline"
              >
                <Switch
                defaultChecked={realtime}
                onClick={(e)=>onActivateRrealtime(e)}
                className="data-[state=checked]:bg-purple data-[state=unchecked]bg-gray-300"
                />
              </Loader>
            )}
        </div>
      <p className="text-gray-500 text-sm">
         {page == 'settings'
         ? 'Manage your account settings, preferences and integrations'
         : page == 'dashoard'
         ? 'A detailed oerview of your metrics, usage, customers and more'
         : page == 'appointment'
         ? 'View and edit all your customers'
         : page == 'email-marketing'
         ? 'Send bulk emails to your customers'
         : page == 'integration'
         ? 'Connect thrd-party applicatons into AuraSales-Ai'
         : 'Modify doman settings, change chatbot options, enter sales questions and train your bot do what you want it to.'
         }
      </p>
    </div>
  )
}

export default BreadCrumb
