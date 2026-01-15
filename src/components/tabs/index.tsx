'use client'

import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { cn } from '@/lib/utils'
import React from 'react'

type Props = {
  triggers: {
    label: string
    icon?: JSX.Element
  }[]
  children: React.ReactNode
  className?: string
  defaultValue?: string
  button?: React.ReactNode   
}

const TabsMenu = ({ triggers, children, className, defaultValue, button }: Props) => {
  const activeTab = defaultValue || triggers[0]?.label

  return (
    <Tabs defaultValue={activeTab} className="w-full">
      <div className="flex items-center justify-between w-full">
        <TabsList className={cn('grid w-full grid-cols-2 bg-muted/50 rounded-none  h-11 p-0', className)}>
          {triggers.map((trigger) => (
            <TabsTrigger
              key={trigger.label}
              value={trigger.label}
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-purple data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-purple gap-2"

            >
              {trigger.icon && <span className="shrink-0">{trigger.icon}</span>}
              {trigger.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {button && <div className="ml-auto">{button}</div>}
      </div>

      <div className="mt-6 w-full">
        {children}
      </div>
    </Tabs>
  )
}

export default TabsMenu