"use client"
import { useChatTime } from '@/hooks/conversation/use-conversation'
import React from 'react'
import { Card, CardContent, CardDescription } from '../ui/card'
import { Avatar, AvatarFallback } from '../ui/avatar'
import { BellRing, User } from 'lucide-react'


type Props={
    title: string 
    description : string 
    createdAt : Date
    id: string 
    onChat(): void  
    seen?: boolean 
}
const ChatCard = ({
    title,
    id,
    description,
    createdAt,
    seen, onChat
  }:Props) => {

    const {messageSentAt , urgent}=useChatTime(createdAt, id)
   return (
    <Card
    onClick={onChat}
    className='rounded-md boredr-r-0 hover:bg-muted cursor-pointer transition duration-150 ease-in-out'>
        <CardContent className='py-3 flex gap-3'>
            <div>
                <Avatar>
                    <AvatarFallback className='bg-muted'>
                        <User/>
                    </AvatarFallback>
                </Avatar>
            </div>
            <div className="justify-between w-full flex ">
                <div>
                    <div className="flex gap-5 items-center ">
                        <CardDescription className='font-bold leading-none text-gray-600'>
                            {title}
                        </CardDescription>
                        {urgent && !seen && <BellRing/> }
                    </div>
                    <CardDescription>
                        {description
                        ? description.substring(0,20) + '...'
                        : 'This chatroom is empty' 
                        }
                    </CardDescription>
                </div>
                <div className="flex w-[100px] justify-end text-muted-foreground">
                    {createdAt ? messageSentAt : ''}
                </div>
            </div>
        </CardContent>
    </Card>
  )
}

export default ChatCard
