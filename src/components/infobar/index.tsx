import React from 'react'
import BreadCrumb from './bread-crumb'
import { Headphones } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar'

const InfoBar = () => {
  return (
    <div
    className='flex w-full justify-between items-center py-1 mb-8'>
        <BreadCrumb/>
        <div className="flex gap-3 items-center">
           
            <Avatar>
                <AvatarFallback className='bg-violet text-white'>
                    <Headphones/>
                    
                </AvatarFallback>
            </Avatar>
            <Avatar>
                <AvatarImage
                src="https://github.com/shadcn.png"
                alt='@shadcn'/>
                <AvatarFallback>SE</AvatarFallback>
            </Avatar>

        </div>
    </div>
  )
}

export default InfoBar
