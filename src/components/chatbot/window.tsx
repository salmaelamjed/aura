import { ChatBotMessageProps } from "@/schema/conversation";
import { forwardRef, useEffect, useState } from "react";
import { UseFormRegister } from "react-hook-form";
import { Avatar, AvatarImage ,AvatarFallback} from "../ui/avatar";
import RealTimeMode from "./real-time";
import Image from "next/image";
import TabsMenu from "../tabs";
import { BOT_TABS_MENU } from "@/constants/menu";
import {  Paperclip } from "lucide-react";
import { TabsContent } from "../ui/tabs";
import Bubble from "./bubble";
import Responding from "./responding";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { CardDescription, CardTitle } from "../ui/card";
import Accordion from "../accordion";

type Props = {
  register: UseFormRegister<ChatBotMessageProps>
  chats: { role: "assistant" | "user"; content: string; link?: string }[]
  onChat(): void
  onResponding: boolean
  domainName: string
  theme?: string | null
  textColor?: string | null
  realtimeMode:
    | {
        chatroom: string
        mode: boolean
      }
    | undefined
  helpdesk: {
    id: string
    question: string
    answer: string
    domainId: string | null
  }[]
  setChat: React.Dispatch<
    React.SetStateAction<
      {
        role: "user" | "assistant"
        content: string
        link?: string | undefined
      }[]
    >
  >
}
const BotWindow = forwardRef<HTMLDivElement, Props>(
  (
    {
      register,
      chats,
      onChat,
      onResponding,
      domainName,
      helpdesk,
      realtimeMode,
      setChat,
      textColor,
      theme,
    },
    ref
  ) => {
     
      
    useEffect(() => {
      if (realtimeMode?.mode) {
        console.log("🟢 BOT → Mode real-time activé:", realtimeMode.chatroom);
      }
    }, [realtimeMode]);
    return (
      <div
        className="h-[550px] w-[450px] flex flex-col
         bg-white rounded-xl mr-[80px] border-[1px] 
           overflow-hidden"
        ref={ref}
      >
        <div className="flex justify-between px-4 pt-4">
          <div className="flex gap-2">
                <Avatar className="w-14 h-14">
                      <AvatarImage
                    src="https://github.com/shadcn.png"
                    alt="@shadcn"
                    />
                    <AvatarFallback>CN</AvatarFallback>

                </Avatar>

                <div className="flex items-start flex-col">
                  <h3 className="text-lg font-bold leading-none">
                    Sales Rep
                  </h3>
                  <p className="text-sm">{domainName?.split('.com')[0] }</p>
                  {realtimeMode?.mode && (
                    <RealTimeMode
                    setChats={setChat}
                    chatRoomId={realtimeMode.chatroom}
                    />
                  )}
                </div>
          </div>
          <div className="relative w-20 h-20">
           <Image
           src={'/images/users.png'}
           alt="users"
           fill
           objectFit="contain"
           />

         </div>
        </div>

        <TabsMenu
        triggers={
           BOT_TABS_MENU
        }
        className=""
        >
          <TabsContent value="chat">
            <div className="flex-col flex h-full">
              <div className="px-3 chat-window overflow-y-auto gap-3 flex-col py-5
              flex h-[285px]"
              ref={ref}>
                {chats.map((chat,key)=>(
                  <Bubble
                  key={key}
                  message={chat}
                  />
                ))}
               {onResponding && <Responding />}
              </div>
              <form 
              onSubmit={onChat}
              className="flex px-3 flex-col flex-1  bg-gray-200">
                <div className="flex justify-between">
                  <textarea
                  {...register("content")}
                  placeholder="Type your message..."
                  className="flex-1 min-h-[24px] max-h-[120px] resize-none border-none bg-transparent 
                             placeholder:text-gray-400 focus:outline-none text-base leading-relaxed
                             scrollbar-thin scrollbar-thumb-gray-300 py-1"
                  rows={1}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      onChat(e);
                    }
                  }}
                />
                  <Button
                  type="submit"
                  className="mt-3 g-purple"
                  >
                    Send
                  </Button>

                </div>
                <Label htmlFor='upload'>
                  <Paperclip/>
                  <Input
                  type="file"
                  id="upload"
                  {...register('image')}
                  className="hidden"
                  />
                </Label>
              </form>
            </div>
          </TabsContent>
         
           <TabsContent value="helpdesk" className="h-full mt-0 p-0">
            <div className="h-full flex flex-col">
              {/* Header */}
              <div className="px-4 pt-4 pb-3 border-b">
                <CardTitle>Help Desk</CardTitle>
                <CardDescription className="mt-1">
                  Browse from a list of questions people usually ask.
                </CardDescription>
              </div>
              
              {/* Scrollable content area */}
              <div className="flex-1 overflow-y-auto px-4 py-3">
                {helpdesk && helpdesk.length > 0 ? (
                  <div className="space-y-3">
                    {helpdesk.map((desk) => (
                      <Accordion
                        key={desk.id}
                        trigger={desk.question}
                        content={desk.answer}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="h-full flex items-center justify-center">
                    <p className="text-gray-500 text-center">
                      No help desk questions available.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </TabsContent>
          
        </TabsMenu>
        <div className="flex justify-center p-1">
          <p className="text-gray-400 text-sm">
            Powered By ElAmjed
          </p>
        </div>
      </div>
    )
  }
)


export default BotWindow
BotWindow.displayName = "BotWindow"
