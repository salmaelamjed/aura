"use client";

import { UploadClient } from "@uploadcare/upload-client";
import { onAiChatBotAssistant, onGetCurrentChatBot } from "@/actions/bot";
import { postToParent, pusherClient } from "@/lib/utils";
import {
  ChatBotMessageProps,
  ChatBotMessageSchema,
} from "@/schema/conversation";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";

const upload = new UploadClient({
  publicKey: process.env.NEXT_PUBLIC_UPLOAD_CARE_KEY as string,
});

export const useChatBot = () => {
  const { register, handleSubmit, reset } = useForm<ChatBotMessageProps>({
    resolver: zodResolver(ChatBotMessageSchema),
  });

  const [currentBot, setCurrentBot] = useState<any>(undefined);
  const messageWindowRef = useRef<HTMLDivElement>(null);
  const [botOpened, setBotOpened] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [onChats, setOnChats] = useState<
    {
      role: "assistant" | "user";
      content: string;
      link?: string;
    }[]
  >([]);
  const [onAiTyping, setOnAiTyping] = useState<boolean>(false);
  const [currentBotId, setCurrentBotId] = useState<string>();
  const [onRealTime, setOnRealTime] = useState<any>(undefined);

  const onOpenChatBot = () => setBotOpened((prev) => !prev);

  const onScrollToBottom = () => {
    messageWindowRef.current?.scroll({
      top: messageWindowRef.current.scrollHeight,
      left: 0,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    onScrollToBottom();
  }, [onChats]);

  useEffect(() => {
    postToParent(
      JSON.stringify({
        width: botOpened ? 550 : 80,
        height: botOpened ? 800 : 80,
      })
    );
  }, [botOpened]);

  let limitRequest = 0;

  useEffect(() => {
    const handleMessage = (e: MessageEvent) => {
      const botid = e.data;

      if (limitRequest < 1 && typeof botid === "string") {
        onGetDomainChatBot(botid).catch(console.error);
        limitRequest++;
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  const onGetDomainChatBot = async (id: string) => {
    setCurrentBotId(id);
    setLoading(true);
    const chatbot = await onGetCurrentChatBot(id);

    if (chatbot) {
      setOnChats((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            chatbot.chatBot?.welcomeMessage ||
            "Hello! How can I help you today?",
        },
      ]);
      setCurrentBot(chatbot);
    }
    setLoading(false);
  };

  const onStartChatting = handleSubmit(async (values) => {
    console.log("ALL VALUES", values);

    if (values.image && values.image.length) {
      console.log("image from ", values.image[0]);
      try {
        const uploaded = await upload.uploadFile(values.image[0]);
        setOnChats((prev) => [
          ...prev,
          { role: "user", content: uploaded.uuid },
        ]);

        setOnAiTyping(true);
        const response = await onAiChatBotAssistant(
          currentBotId!,
          onChats,
          "user",
          uploaded.uuid
        );

        if (response) {
          setOnAiTyping(false);
          if (response.live) {
            setOnRealTime({
              chatroom: response.chatRoom,
              mode: response.live,
            });
          } else {
            setOnChats((prev: any) => [...prev, response.response]);
          }
        }
      } catch (error) {
        console.error("Image upload error:", error);
        setOnAiTyping(false);
      }
      reset();
      return;
    }

    // Gestion du message texte
    if (values.content && values.content.trim()) {
      const newUserMessage = {
        role: "user",
        content: values.content.trim(),
      };

      setOnChats((prev: any) => [...prev, newUserMessage]);
      setOnAiTyping(true);

      try {
        const response = await onAiChatBotAssistant(
          currentBotId!,
          [...onChats, newUserMessage],
          "user",
          values.content.trim()
        );

        if (response) {
          setOnAiTyping(false);
          if (response.live) {
            console.log(
              "🟢 Mode real-time activé, chatroom:",
              response.chatRoom
            );
            setOnRealTime({
              chatroom: response.chatRoom,
              mode: response.live,
            });
            setOnChats((prev) => [
              ...prev,
              {
                role: "assistant",
                content:
                  "Un agent vient de rejoindre la conversation en direct.",
              },
            ]);
          } else if (response.response) {
            setOnChats((prev: any) => [...prev, response.response]);
          }
        }
      } catch (error) {
        console.error("Chat error:", error);
        setOnAiTyping(false);
        setOnChats((prev) => [
          ...prev,
          {
            role: "assistant",
            content: "Sorry, I'm having trouble responding right now.",
          },
        ]);
      }
      reset();
    }
  });

  return {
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
  };
};

export const useRealTime = (
  chatRoom: string,
  setChats: React.Dispatch<React.SetStateAction<any[]>>
) => {
  useEffect(() => {
    if (!chatRoom) {
      console.log("❌ useRealTime: No chatRoom provided");
      return;
    }

    console.log("🟢 useRealTime: Setting up for chatRoom:", chatRoom);
    console.log("📡 Pusher current state:", pusherClient.connection.state);

    // Attendre que Pusher soit connecté
    const checkConnection = () => {
      if (pusherClient.connection.state === "connected") {
        setupChannel();
      } else if (pusherClient.connection.state === "connecting") {
        console.log("⏳ Pusher is connecting, waiting...");
        setTimeout(checkConnection, 500);
      } else {
        console.log("⚠️ Pusher is not connected, trying to connect...");
        pusherClient.connect();
        setTimeout(checkConnection, 1000);
      }
    };

    const setupChannel = () => {
      console.log("✅ Pusher connected, subscribing to channel:", chatRoom);

      const channel = pusherClient.subscribe(chatRoom);

      channel.bind("pusher:subscription_succeeded", () => {
        console.log("✅ Successfully subscribed to:", chatRoom);
      });

      channel.bind("pusher:subscription_error", (err: any) => {
        console.error("❌ Subscription error:", err);
      });

      // ✅ CORRECTION: Écouter les messages avec la bonne structure
      channel.bind("realtime-mode", (data: any) => {
        console.log("📨 Message received:", data);

        // Vérifier la structure des données
        if (data.chat) {
          // "OWNER" = assistant, "CUSTOMER" = user
          const role = data.chat.role === "OWNER" ? "assistant" : "user";

          const newMessage = {
            role,
            content: data.chat.message,
            id: data.chat.id || Date.now().toString(),
          };

          console.log("📝 Adding new message:", newMessage);

          setChats((prev) => {
            // Éviter les doublons
            const isDuplicate = prev.some(
              (msg) =>
                msg.content === newMessage.content &&
                msg.role === newMessage.role
            );

            if (isDuplicate) {
              console.log("⚠️ Duplicate message, skipping");
              return prev;
            }

            console.log("✅ Message added successfully");
            return [...prev, newMessage];
          });
        } else {
          console.error(
            "❌ Invalid message format, missing 'chat' property:",
            data
          );
        }
      });
    };

    // Démarrer la vérification de connexion
    checkConnection();

    // Nettoyage
    return () => {
      console.log("🧹 Cleaning up real-time for chatRoom:", chatRoom);
      try {
        pusherClient.unsubscribe(chatRoom);
      } catch (error) {
        console.error("Error during cleanup:", error);
      }
    };
  }, [chatRoom, setChats]);
};
