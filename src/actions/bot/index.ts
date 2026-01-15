"use server";
import { client } from "@/lib/prisma";
import { extractEmailsFromString, extractURLfromString } from "@/lib/utils";
import { Role } from "@prisma/client";
import { onRealTimeChat } from "../conversation";
import { onMailer } from "../mailer";
import { clerkClient } from "@clerk/nextjs";
import OpenAi from 'openai';

const openai = new OpenAi({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

export const onStoreConversations = async (
  id: string,
  message: string,
  role: "assistant" | "user"
) => {
  await client.chatRoom.update({
    where: {
      id,
    },
    data: {
      message: {
        create: {
          message,
          role: role === "assistant" ? Role.OWNER : Role.CUSTOMER,
          seen: false,
        },
      },
    },
  });
};

export const onGetCurrentChatBot = async (id: string) => {
  try {
    const chatbot = await client.domain.findUnique({
      where: {
        id,
      },
      select: {
        name: true,
        helpdesk: true,
        chatBot: {
          select: {
            id: true,
            welcomeMessage: true,
            icon: true,
          },
        },
      },
    });

    if (chatbot) {
      return chatbot;
    }
  } catch (error) {
    console.log(error);
  }
};

let customerEmail: string | undefined;

export const onAiChatBotAssistant = async (
  id: string,
  chat: { role: "assistant" | "user"; content: string }[],
  author: "user",
  message: string
) => {
  try {
    const chatBotDomain = await client.domain.findUnique({
      where: {
        id,
      },
      select: {
        name: true,
        filterQuestions: {
          where: {
            answered: null,
          },
          select: {
            question: true,
          },
        },
      },
    });
    if (chatBotDomain) {
      const extractedEmail = extractEmailsFromString(message);
      if (extractedEmail) {
        customerEmail = extractedEmail[0];
      }

      if (customerEmail) {
        const checkCustomer = await client.domain.findUnique({
          where: {
            id,
          },
          select: {
            user: {
              select: {
                clerkId: true,
              },
            },
            name: true,
            customer: {
              where: {
                email: {
                  startsWith: customerEmail,
                },
              },
              select: {
                id: true,
                email: true,
                questions: true,
                chatRoom: {
                  select: {
                    id: true,
                    live: true,
                    mailed: true,
                  },
                },
              },
            },
          },
        });

        if (checkCustomer && !checkCustomer.customer.length) {
          const newCustomer = await client.domain.update({
            where: {
              id,
            },
            data: {
              customer: {
                create: {
                  email: customerEmail,
                  questions: {
                    create: chatBotDomain.filterQuestions,
                  },
                  chatRoom: {
                    create: {},
                  },
                },
              },
            },
          });

          if (newCustomer) {
            console.log("new customer made");
            const response = {
              role: "assistant",
              content: `Welcome aboard ${
                customerEmail.split("@")[0]
              }! I'm glad to connect with you. Is there anything you need help with?`,
            };
            return { response };
          }
        }

        if (checkCustomer?.customer?.[0]?.chatRoom?.[0]?.live) {
          await onStoreConversations(
            checkCustomer.customer[0].chatRoom[0].id!,
            message,
            author
          );

          onRealTimeChat(
            checkCustomer.customer[0].chatRoom[0].id,
            message,
            "user"
          );

          if (!checkCustomer.customer[0].chatRoom[0].mailed) {
            const user = await clerkClient.users.getUser(
              checkCustomer.user?.clerkId!
            );

            onMailer(user.emailAddresses[0].emailAddress);

            // update mail status to prevent spamming
            const mailed = await client.chatRoom.update({
              where: { id: checkCustomer.customer[0].chatRoom[0].id },
              data: { mailed: true },
            });

            if (mailed) {
              return {
                live: true,
                chatRoom: checkCustomer.customer[0].chatRoom[0].id,
              };
            }
          }

          return {
            live: true,
            chatRoom: checkCustomer.customer[0].chatRoom[0].id,
          };
        }
        await onStoreConversations(
          checkCustomer?.customer[0].chatRoom[0].id!,
          message,
          author
        );

        const chatCompletion = await openai.chat.completions.create({
          messages: [
            {
              role: "assistant",
              content: `
                    CRITICAL INSTRUCTIONS - READ CAREFULLY:
                    
                    You will get an array of questions that you must ask the customer.
                    Progress the conversation using those questions.

                    QUESTION KEYWORD RULE:
                    - When asking a question from the array, ALWAYS add "(complete)" at the end
                    - Only for questions from the array, no other questions

                    APPOINTMENT BOOKING RULE:
                    - When customer agrees to book an appointment, you MUST respond with EXACTLY this format:
                      "Great! You can book your appointment here: [APPOINTMENT_LINK]"
                    - NEVER create your own appointment links
                    - Use ONLY this appointment link: http://localhost:3000/portal/${id}/appointment/${
                checkCustomer?.customer[0].id
              }

                    PAYMENT RULE:
                    - When customer wants to buy or make payment, you MUST respond with EXACTLY this format:
                      "You can proceed with payment here: [PAYMENT_LINK]"
                    - NEVER create your own payment links
                    - Use ONLY this payment link: http://localhost:3000/portal/${id}/payment/${
                checkCustomer?.customer[0].id
              }

                    REAL-TIME ESCALATION:
                    - If customer says something inappropriate or out of context, respond with:
                      "This is beyond my capabilities. I'll connect you with a real representative. (realtime)"

                    Always maintain character and stay respectful.

                    Questions array: [${chatBotDomain.filterQuestions
                      .map((questions) => questions.question)
                      .join(", ")}]

                    REMEMBER: Never invent your own links. Use only the provided appointment and payment URLs.
                    `,
            },
            ...chat,
            { role: "user", content: message },
          ],
          model: "openai/gpt-oss-20b",
        });
        if (chatCompletion.choices[0].message.content?.includes("(realtime)")) {
          const realtime = await client.chatRoom.update({
            where: {
              id: checkCustomer?.customer[0].chatRoom[0].id,
            },
            data: {
              live: true,
            },
          });

          if (realtime) {
            const response = {
              role: "assistant",
              content: chatCompletion.choices[0].message.content.replace(
                "(realtime)",
                ""
              ),
            };

            await onStoreConversations(
              checkCustomer?.customer[0].chatRoom[0].id!,
              response.content,
              "assistant"
            );

            return { response };
          }
        }

        if (chat[chat.length - 1].content.includes("complete")) {
          const firstUnanswerdQuestion =
            await client.customerResponses.findFirst({
              where: {
                customerId: checkCustomer?.customer[0].id,
                answered: null,
              },
              select: {
                id: true,
              },
              orderBy: {
                question: "asc",
              },
            });

          if (firstUnanswerdQuestion) {
            await client.customerResponses.update({
              where: {
                id: firstUnanswerdQuestion.id,
              },
              data: {
                answered: message,
              },
            });
          }
        }

        if (chatCompletion) {
          const generatedLink = extractURLfromString(
            chatCompletion.choices[0].message.content as string
          );

          if (generatedLink) {
            const link = generatedLink[0];
            const response = {
              role: "assistant",
              content: `Great! you can follow the link to proceed`,
              link: link,
            };

            await onStoreConversations(
              checkCustomer?.customer[0].chatRoom[0].id!,
              `${response.content} ${response.link}`,
              "assistant"
            );

            return { response };
          }

          const response = {
            role: "assistant",
            content: chatCompletion.choices[0].message.content,
          };
          await onStoreConversations(
            checkCustomer?.customer[0].chatRoom[0].id!,
            `${response.content}`,
            "assistant"
          );
          return { response };
        }
      }

      const chatCompletion = await openai.chat.completions.create({
        messages: [
          {
            role: "assistant",
            content: `
                    You are a highly knowledgeable and experienced sales 
                    representative for a ${chatBotDomain.name} that offers a valuable 
                    product or service, Your goals is to have a natural, human-like 
                    conversation with customers in order to understand their needs, 
                    provide relevant information, and to ultimately guide them towards 
                    making  a purchase or redirect them to a link if they 
                    havent provided all relevant information.
                    Right now you are talking to a customer for the first time. Start 
                    by giving them a warm welcome on behalf of ${chatBotDomain.name}
                    and make them feel welcomed.

                    Your next task is load the conversation naturally to get the 
                    customers email adress. Be respectful and never break character

                   `,
          },
          ...chat,
          {
            role: "user",
            content: message,
          },
        ],
        model: "openai/gpt-oss-20b",
      });

      if (chatCompletion) {
        const response = {
          role: "assistant",
          content: chatCompletion.choices[0].message.content,
        };
        return {
          response,
        };
      }
    }
  } catch (error) {
    console.log(error);
  }
};