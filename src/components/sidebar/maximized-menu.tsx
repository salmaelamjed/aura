import Image from 'next/image'
import React from 'react'
import { X } from 'lucide-react'
import { SIDE_BAR_MENU } from '@/constants/menu'
import DomainMenu from './domain-menu'
import MenuItem from './menu-items'
import ConfirmSignOutModal from '@/components/ui/confirm-signout-modal'
type Props={
  onExpand():void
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
const MaxMenu = ({current, domains, onExpand}:Props) => {
  return (
<div className='py-3 px-4 flex flex-col h-full'>
<div className='flex justify-between items-center'>
 <div>
   <Image
    src={'/images/landinglogo.svg'}
    alt='logo'
    sizes='200vw'
    className='transition-opacity duration-400'
    width={250}
          height={200}
    priority
  />
 </div>
  <div>
    <X
    className='cursor-pointer transition-opacity duration-400 text-gray-300 hover:text-gray-500 mb-4'
    size={24}
    onClick={onExpand}
  />
  </div>
</div>
        <div className="flex flex-col justify-between h-full ">
            <div className="flex-col col">
                <p className="text-xs text-gray-500 mb-3">
                    MENU
                </p>
                {SIDE_BAR_MENU.map((menu,key)=>(
                    <MenuItem 
                     size="max"
                     {...menu}
                     key={key}
                     current={current}
                     />
                ))}
                <DomainMenu domains={domains}/>
            </div>
            <div className="flex flex-col">
                <p className="text-xs text-gray-500 mb-3">
                   OPTIONS
                </p>
                 <ConfirmSignOutModal />
                 
            </div>
          </div>
    </div>
    
  )
}

export default MaxMenu
