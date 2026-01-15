import { onGetSubscriptionPlan } from '@/actions/settings'
import InfoBar from "@/components/infobar"
import BillingSettings from "@/components/settings/billing-settings"
import ChangePassword from '@/components/settings/change-password'

const validatePlanType = (plan: string): 'STANDARD' | 'PRO' | 'ULTIMATE' => {
  const validPlans: Array<'STANDARD' | 'PRO' | 'ULTIMATE'> = ['STANDARD', 'PRO', 'ULTIMATE']
  
  if (validPlans.includes(plan as 'STANDARD' | 'PRO' | 'ULTIMATE')) {
    return plan as 'STANDARD' | 'PRO' | 'ULTIMATE'
  }
  
  return 'STANDARD'
}

const Page = async () => {
  const planString = await onGetSubscriptionPlan() as string
  const plan = validatePlanType(planString)
  
  return (
    <>
      <InfoBar/>
      <div className="overflow-y-auto w-full chat-window flex-1 h-0 flex flex-col gap-10">
        <BillingSettings plan={plan}/>
        <ChangePassword/>
      </div>
    </>
  )
}

export default Page