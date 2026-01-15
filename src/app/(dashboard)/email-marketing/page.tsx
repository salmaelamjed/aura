import { onGetAllCampaigns, onGetAllCustomers } from '@/actions/mail'
import EmailMarketing from '@/components/email-marketing'
import InfoBar from '@/components/infobar'
import { currentUser } from '@clerk/nextjs'
import React from 'react'

const Page = async() => {
  const user = await currentUser()
  if(!user) return null

  const customers = await onGetAllCustomers(user.id)
  const campaigns = await onGetAllCampaigns(user.id)

  console.log("📊 Page data:", { 
    customersExists: !!customers,
    campaignsCount: campaigns?.length || 0,
    campaigns 
  })

  return (
    <>
      <InfoBar/>
      <EmailMarketing
        campaigns={campaigns}
        subscription={customers?.subscription || null}
        domains={customers?.domains || []}
      />
    </>
  )
}

export default Page