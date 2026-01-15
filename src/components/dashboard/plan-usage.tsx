import React from 'react'
import ProgressBar from '../progress'

type Props={
   plan : 'STANDARD' | 'PRO' | 'ULTIMATE'
   creditsRemaining: number 
   domains : number 
   clients : number 
}
const PlanUsage = ({plan , 
    creditsRemaining,
    domains,
    clients
}:Props) => {

   const getPlanLimits = () => {
    switch(plan) {
      case 'STANDARD': return { credits: 10, domains: 1, contacts: 50 }
      case 'PRO': return { credits: 50, domains: 2, contacts: 400 }
      case 'ULTIMATE': return { credits: 500, domains: 250, contacts: 500 }
      default: return { credits: 10, domains: 1, contacts: 50 }
    }
  } 
  const limits = getPlanLimits()
  
  // Calculer les crédits utilisés
  const creditsUsed = limits.credits - creditsRemaining
  return (
    <div className="flex flex-col gap-5 py-5">
        <ProgressBar
            end={limits.credits}
        label="Email Credits"
        credits={creditsUsed}
        />
         <ProgressBar
            end={limits.domains}
        label="Domains"
        credits={domains}
        />
         <ProgressBar
            end={limits.contacts}
        label="Contacts"
        credits={clients}
        />
    </div>
  )
}

export default PlanUsage
