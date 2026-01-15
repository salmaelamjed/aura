'use client'

import { onGetChatMessages, onGetDomainChatRooms, onOwnerSendMessage, onRealTimeChat, onViewReadMessages } from "@/actions/conversation"
import { useChatContext } from "@/context/user-chat-context"
import { getMonthName, pusherClient } from "@/lib/utils"
import { ChatBotMessageSchema, ConvesationSearchProps, ConvesationSearchSchema } from "@/schema/conversation"
import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect, useRef, useState } from "react"
import { useForm } from "react-hook-form"

type ChatRoomItem = {
  email: string | null
  chatRoom: {
    id: string
    createdAt: Date
    message: {
      message: string
      createdAt: Date
      seen: boolean
    }[]
  }[]
}

export const useConversation = () => {
  // Utiliser useForm pour gérer le formulaire
  const form = useForm<ConvesationSearchProps>({
    resolver: zodResolver(ConvesationSearchSchema),
    mode: 'onChange',
    defaultValues: { domain: '' },
  })

  const { setLoading: loadMessage, setChats, setChatRoom } = useChatContext()
  const [chatRooms, setChatRooms] = useState<ChatRoomItem[]>([])
  const [loading, setLoading] = useState<boolean>(false)

  // Observer les changements de valeur
  const watchDomain = form.watch('domain')

  useEffect(() => {
    const fetchChatRooms = async (domainId: string) => {
      setLoading(true)
      try {
        const rooms = await onGetDomainChatRooms(domainId)
        if (rooms) {
          setChatRooms(rooms.customer)
        }
      } catch (error) {
        console.error("Error fetching chat rooms:", error)
      } finally {
        setLoading(false)
      }
    }

    if (watchDomain) {
      fetchChatRooms(watchDomain)
    } else {
      // Si aucun domaine n'est sélectionné, vider la liste
      setChatRooms([])
    }
  }, [watchDomain])

  const onGetActiveChatMessages = async (id: string) => {
    try {
      loadMessage(true)
      const messages = await onGetChatMessages(id)
      if (messages) {
        setChatRoom(id)
        setChats(messages[0].message as any)
      }
    } catch (error) {
      console.error("Erreur chargement messages:", error)
    } finally {
      loadMessage(false)
    }
  }

  return {
    form,  // Retourner form au lieu de register
    chatRooms,
    loading,
    onGetActiveChatMessages,
  }
}

export const useChatTime = (createdAt: Date, roomId: string) => {
  const { chatRoom } = useChatContext()
  const [messageSentAt, setMessageSentAt] = useState<string>()
  const [urgent, setUrgent] = useState<boolean>(false)

  const onSetMessageRecievedDate = () => {
    const dt = new Date(createdAt)
    const current = new Date()
    const currentDate = current.getDate()
    const hr = dt.getHours()
    const min = dt.getMinutes().toString().padStart(2, '0')
    const date = dt.getDate()
    const month = dt.getMonth()
    const difference = currentDate - date

    if (difference <= 0) {
      const hour12 = hr % 12 || 12
      const ampm = hr >= 12 ? 'PM' : 'AM'
      setMessageSentAt(`${hour12}:${min} ${ampm}`)
      if (current.getHours() - dt.getHours() < 2) {
        setUrgent(true)
      }
    } else {
      setMessageSentAt(`${date} ${getMonthName(month)}`)
    }
  }

  const onSeenChat = async () => {
    if (chatRoom == roomId && urgent) {
      await onViewReadMessages(roomId)
      setUrgent(false)
    }
  }

  useEffect(() => {
    onSeenChat()
  }, [chatRoom])

  useEffect(() => {
    onSetMessageRecievedDate()
  }, [])

  return {
    urgent,
    messageSentAt,
    onSetMessageRecievedDate,
    onSeenChat
  }
}

export const useChatWindow = () => {
  const { chats, loading, setChats, chatRoom } = useChatContext()
  const messageWindowRef = useRef<HTMLDivElement | null>(null)
  const form = useForm({
    resolver: zodResolver(ChatBotMessageSchema),
    mode: 'onChange'
  })

  const onScrollToBottom = () => {
    setTimeout(() => {
      messageWindowRef.current?.scroll({
        top: messageWindowRef.current.scrollHeight,
        left: 0,
        behavior: 'smooth',
      })
    }, 100)
  }

  useEffect(() => {
    onScrollToBottom()
  }, [chats])

  useEffect(() => {
    if (!chatRoom) return

    const channel = pusherClient.subscribe(chatRoom)

    channel.bind('realtime-mode', (data: any) => {
      const newMessage = {
        role: mapRoleToFrontend(data.chat.role),
        content: data.chat.message,
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9)
      }

      setChats((prev: any) => [...prev, newMessage])
    })

    return () => {
      channel.unbind('realtime-mode')
      pusherClient.unsubscribe(chatRoom)
    }
  }, [chatRoom, setChats])

  const mapRoleToFrontend = (role: string): "user" | "assistant" => {
    if (role === "OWNER" || role === "assistant") return "assistant"
    if (role === "CUSTOMER" || role === "user") return "user"
    return "user"
  }

  const mapMessagesToFrontend = (messages: any[]) => {
    return messages.map(msg => ({
      ...msg,
      role: mapRoleToFrontend(msg.role)
    }))
  }

  const onHandleSentMessage = form.handleSubmit(async (values) => {
    if (!chatRoom || !values.content?.trim()) return

    try {
      const content = values.content
      
      // Reset le formulaire
      form.reset({ content: '', image: undefined })
      
      // Envoyer le message
      await onOwnerSendMessage(
        chatRoom,
        content,
        'assistant',
      )

    } catch (error) {
      console.error("Erreur envoi message:", error)
      // Remettre le message en cas d'erreur
      form.reset({ content: values.content, image: values.image })
    }
  })

  return {
    form,
    chats: mapMessagesToFrontend(chats),
    loading,
    chatRoom,
    handleSubmit: onHandleSentMessage,
    messageWindowRef,
    onScrollToBottom
  }
}