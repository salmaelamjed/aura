import React from 'react'
import { SIDE_BAR_MENU } from '@/constants/menu'
import MenuItem from './menu-items'
import DomainMenu from './domain-menu'
import MinSignOutButton from './min-signout-button'
import Image from 'next/image'
type Props={
  onShrink():void
  current: string
  onSignOut(): void 
  domains:
  | {
    id: string
    name: string 
    icon: string | null 
  }[]
  |null
  |undefined
}
const MinMenu = ({current, domains, onShrink}:Props) => {
  return (
   <div className="py-3 flex flex-col items-center h-full">
    <button
        onClick={onShrink}
        className="mb-8 p-2 rounded-lg hover:bg-purple/10 transition-colors animate-fade-in"
      >
        <Image
        src={'/images/logodash.svg'}
        width={40}
        height={40}
        alt='Logo'
        />
      </button>
        <div className="flex-col flex">
            {SIDE_BAR_MENU.map((menu,key)=>(
                <MenuItem
                 size="min"
                 {...menu}
                 key={key}
                 current={current}
                />
            ))}
            <DomainMenu
            min
            domains={domains}
            />
        </div>
       <div className="mt-auto pb-4 animate-fade-in delay-200">
        <MinSignOutButton />
      </div>
   </div>
    
  )
}

export default MinMenu
