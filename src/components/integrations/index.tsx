import { INTEGRATION_LIST_ITEMS } from '@/constants/intagrations'
import React from 'react'
import { Card, CardContent, CardDescription } from '../ui/card'
import Image from 'next/image'
import IntegrationTrigger from './IntegrationTrigger'


type Props={
    connections:{
        stripe : boolean
    }
}
const IntegrationsList = ({connections}:Props) => {
  return (
    <div className="flex-1 h-0 grid grid-cols-3 md:grid-cols-1 content-start xl:grid-cols-4 gap-3 ">
       {INTEGRATION_LIST_ITEMS.map((item)=>(
        <Card key={item.id}>
            <CardContent className='flex flex-col p-5 gap-2'>
                <div className="flex w-full justify-between items-start gap-x-20">
                    <div className="">
                        <div className="w-10 h-10 relative">
                         <Image
                         src={item.logo}
                         alt='logo'
                         fill
                         />
                        </div>
                        <h2 className="font-bold capitalize"> {item.name} </h2>
                    </div>
                    <IntegrationTrigger
                    connections={connections}
                    title={item.title}
                    description={item.description}
                    logo={item.logo}
                    name={item.name}
                    />
                </div>
                <CardDescription> {item.description} </CardDescription>
            </CardContent>
        </Card>
       ))}
    </div>
  )
}

export default IntegrationsList
