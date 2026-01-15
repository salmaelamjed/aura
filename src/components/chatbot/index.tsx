"use client"
import { useChatBot } from '@/hooks/chatbot/use-chatbot';
import React from 'react'
import BotWindow from './window';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { MessageCircle } from 'lucide-react';

const AiChatBot = () => {
    const {
        onOpenChatBot,
        botOpened,
        onChats,
        register,
        onStartChatting,
        onAiTyping,
        messageWindowRef,
        currentBot,
        loading,
        onRealTime,
        setOnChats,
    }=useChatBot();
  return (
    <div
     className="h-screen flex flex-col justify-end items-end gap-4">
       {/* bot opened*/}
      {botOpened &&(
        <BotWindow
        setChat={setOnChats}
        realtimeMode={onRealTime}
        helpdesk={currentBot?.helpdesk || []}
        domainName={currentBot?.name!}
        ref={messageWindowRef}
        chats={onChats}
        register={register}
        onResponding={onAiTyping}
        onChat={onStartChatting}
        
        />
      )}
      <div className={cn(
        'rounded-full relative cursor-pointer shadow-md w-16 h-16 flex items-center justify-center bg-purple-300',
        loading ? 'invisible' : 'visible'
      )}
      onClick={onOpenChatBot}>
        {currentBot?.chatBot?.icon ?(
          <Image
           src={`https://5u0kesvn9y.ucarecd.net/${currentBot.chatBot.icon}/`}
          alt='bot'
          fill
          className='rounded-full'
          />
        ):(
          <MessageCircle  className='w-8 h-8 text-white' />
        )}

      </div>
    </div>
  )
}

export default AiChatBot
