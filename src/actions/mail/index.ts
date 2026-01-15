'use server'

import { client } from "@/lib/prisma"
import { currentUser } from "@clerk/nextjs"
import nodemailer from 'nodemailer'
import { revalidatePath } from 'next/cache' 

export const onGetAllCustomers= async(id : string )=>{

    try {
        const customers=await client.user.findUnique({
            where:{
                clerkId: id,
            },
            select:{
                subscription :{
                    select:{
                        credits: true ,
                        plan: true,
                    },
                },
                domains:{
                    select:{
                        customer:{
                            select:{
                                id : true , 
                                email: true , 
                                domain:{
                                    select:{
                                        name:true
                                    }
                                }
                            }
                        }
                    }
                }
            }
        })

        if(customers){
            return customers
        }
        
    } catch (error) {
        console.log(error)
    }

}

export const onGetAllCampaigns = async (id: string) => {
  try {
    console.log("🔍 Fetching campaigns for clerkId:", id);

    const user = await client.user.findUnique({
      where: {
        clerkId: id,
      },
      select: {
        id: true,
        campaigns: {
          select: {
            name: true,
            id: true,
            customers: true,
            createdAt: true,
            template: true,
          },
          orderBy: {
            createdAt: "desc",
          },
        },
      },
    });

    console.log("📦 User found:", !!user);
    console.log("📦 Campaigns found:", user?.campaigns?.length || 0);
    console.log("📦 Campaigns data:", user?.campaigns);

    if (user && user.campaigns) {
     return user.campaigns;
    }

    return [];
  } catch (error) {
    console.error("❌ Error in onGetAllCampaigns:", error);
    return [];
  }
};


export const onCreateMarketingCampain=async( name : string)=>{

  try {
    const user= await currentUser()
    if(!user) return null

    const campain = await client.user.update({
      where:{
        clerkId: user.id
      },
      data:{
        campaigns:{
          create:{
            name,
          }
        }
      }
    })
    if(campain){
      return{
        status: 200,
        message:'You campain was created'
      }
    }
  } catch (error) {
    console.log(error)
  }

}

export const onSaveEmailTemplate = async (
  template: string,
  campainId: string
) => {
  try {
    console.log("📧 Saving template:", { template, campainId });

    // Valider que le template n'est pas vide
    if (!template || template.trim() === "") {
      throw new Error("Template cannot be empty");
    }

    const newTemplate = await client.campaign.update({
      where: {
        id: campainId,
      },
      data: {
        template,
      },
    });

    console.log("✅ Template saved:", newTemplate);
    revalidatePath("/email-marketing");

    return {
      status: 200,
      message: "Email template saved successfully",
    };
  } catch (error) {
    console.log("❌ Error saving template:", error);
    throw error;
  }
};

export const onAddCustomersToEmail=async(
  customers : string[],
  id : string 
)=>{


  try {
    console.log(customers, id)
    const customerAdd = await client.campaign.update({
      where:{
        id,
      },
      data:{
        customers,
      }
    })
    if(customerAdd){
      return{
        status : 200,
        message : 'Customer Added to campain'
      }
    }
    
  } catch (error) {
    console.log(error)
  }
}

export const onBulkMailer = async (emails: string[], campainId: string) => {
  try {
    const user = await currentUser();
    if (!user) return null;

    // Get the template for this campaign
    const template = await client.campaign.findUnique({
      where: {
        id: campainId,
      },
      select: {
        name: true,
        template: true,
      },
    });

    if (!template || !template.template) {
      throw new Error("No template found for this campaign");
    }

    // Parse template
    let emailContent: string;
    try {
      emailContent = JSON.parse(template.template);
    } catch (parseError) {
      console.error("Error parsing template:", parseError);
      // Si le parsing échoue, utilisez le template tel quel
      emailContent = template.template;
    }

    // Configurer le transporteur SMTP
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com", // Correction: 'smtp' pas 'stmp'
      port: 587, // Utilisez 587 pour STARTTLS ou 465 pour SSL
      secure: false, // true pour 465, false pour 587
      auth: {
        user: process.env.NODE_MAILER_EMAIL,
        pass: process.env.NODE_MAILER_GMAIL_APP_PASSWORD,
      },
    });

    // Vérifier la connexion SMTP
    await transporter.verify();

    // Préparer les options d'email
    const mailOptions = {
      from: `"AuraSales AI" <${process.env.NODE_MAILER_EMAIL}>`,
      to: emails, 
      subject: template.name,
      html: emailContent,
      text:
        typeof emailContent === "string"
          ? emailContent.replace(/<[^>]*>/g, "")
          : "", 
    };

    const info = await transporter.sendMail(mailOptions);
    console.log("Email sent:", info.messageId);

    // Mettre à jour les crédits
    const creditsUsed = await client.user.update({
      where: {
        clerkId: user.id,
      },
      data: {
        subscription: {
          update: {
            credits: { decrement: emails.length },
          },
        },
      },
    });

    if (creditsUsed) {
      return {
        status: 200,
        message: `Campaign emails sent to ${emails.length} recipients`,
      };
    }
  } catch (error) {
    console.error("Error in onBulkMailer:", error);
    throw error; // Important pour que l'erreur soit visible
  }
};

export const onGetAllCustomerResponses=async(id : string)=>{

  try {
    const user = await currentUser()
    if(!user) return null

    const answers=await client.user.findUnique({
      where:{
         clerkId: user.id
      },
      select:{
        domains:{
          select:{
            customer:{
              select:{
                questions:{
                  where:{
                    customerId: id,
                    answered: {
                      not: null
                    }
                  },
                  select:{
                    question:true,
                    answered: true
                  }
                }
              }
            }
          }
        }
      }
    })

    if(answers){
      return answers.domains
    }
    
  } catch (error) {
    console.log(error)
  }
}


export const onGetEmailTemplate=async(id : string)=>{

  try {
     const template= await client.campaign.findUnique({
      where:{
        id,
      },
      select:{
        template:true
      }
     })

     if (template && template.template) {
      if (typeof template.template === "string") {
        return template.template;
      }
     }
     return null; 
  } catch (error) {
    console.log(error)
  }

}