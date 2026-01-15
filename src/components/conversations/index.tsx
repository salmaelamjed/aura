'use client'
import React from 'react'
import TabsMenu from '../tabs'
import { TABS_MENU } from '@/constants/menu'
import { TabsContent } from '../ui/tabs'
import ConversationSearch from './search'
import { Loader } from '../loader'
import { CardDescription } from '../ui/card'
import ChatCard from './chat-card'
import { useConversation } from '@/hooks/conversation/use-conversation'
import { Form } from "@/components/ui/form";

type Props = {
  domains?:
    | {
        name: string
        id: string
        icon: string
      }[]
    | undefined
}

const ConversationMenu = ({ domains }: Props) => {
  const { form, chatRooms, loading, onGetActiveChatMessages } = useConversation()

  return (
    <div className="flex flex-col h-full">
      <TabsMenu
        triggers={TABS_MENU}
        className="flex-4 flex"
      >
        <TabsContent value="unread" className="mt-0 flex flex-col flex-1">
          <Form {...form}>
            <form>  
              <ConversationSearch domains={domains} form={form} />
            </form>
          </Form>
          <div className="flex flex-col mt-4 flex-1 overflow-y-auto">
            <Loader loading={loading}>
              {chatRooms && chatRooms.length > 0 ? (
                chatRooms.map((room) => {
                  const chat = room.chatRoom[0]
                  const lastMessage = chat.message[0]

                  return (
                    <ChatCard
                      key={chat.id}
                      seen={lastMessage?.seen ?? true}
                      id={chat.id}
                      onChat={() => onGetActiveChatMessages(chat.id)}
                      createdAt={lastMessage?.createdAt}
                      title={room.email || 'Unknown Customer'}
                      description={lastMessage?.message || 'No messages yet'}
                    />
                  )
                })
              ) : (
                <CardDescription className="text-center py-12 text-muted-foreground">
                  No chats for your domain
                </CardDescription>
              )}
            </Loader>
          </div>
        </TabsContent>

        <TabsContent value="all" className="mt-0">
          <div className="flex items-center justify-center h-96 text-muted-foreground">
            All conversations (coming soon)
          </div>
        </TabsContent>

        <TabsContent value="expired" className="mt-0">
          <div className="flex items-center justify-center h-96 text-muted-foreground">
            Expired conversations (coming soon)
          </div>
        </TabsContent>

        <TabsContent value="starred" className="mt-0">
          <div className="flex items-center justify-center h-96 text-muted-foreground">
            Starred conversations (coming soon)
          </div>
        </TabsContent>
      </TabsMenu>
    </div>
  )
}

export default ConversationMenu