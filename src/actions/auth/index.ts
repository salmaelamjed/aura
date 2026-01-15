'use server'
import { client } from "@/lib/prisma";
import { currentUser, redirectToSignIn } from "@clerk/nextjs";
import { onGetAllAccountDomains } from "../settings";

export const onCompleteUserRegistration = async (
  fullname: string,
  clerkId: string,
  type: string
) => {
  try {
    const registred = await client.user.create({
      data: {
        fullname,
        clerkId,
        type,
        subscription: {
          create: {},
        },
      },
      select: {
        fullname: true,
        id: true,
        type: true,
      },
    });

    if (registred) {
      return { status: 200, user: registred };
    }
  } catch (error) {
    // return { status: 400 };
    console.log('Error registring user:', error)
  }
};
export const onLoginUser = async () => {
  const user = await currentUser();
  if (!user) redirectToSignIn();
  else {
    try {
      const authenticated = await client.user.findUnique({
        where: {
          clerkId: user.id,
        },
        select: {
          fullname: true,
          id: true,
          type: true,
        },
      });
      if (authenticated) {
        const domains = await onGetAllAccountDomains();
        return {
          status: 200,
          user: authenticated,
          domain: domains?.domains,
          success: true,
        };
      }
       return {
         status: 404,
         message: "User not found in database",
         success: false,
       };
    } catch (error) {
       console.log("error authenticating user:", error);
       return {
         status: 400,
         message: "Authentication error",
         success: false,
       };
    }
  }
};