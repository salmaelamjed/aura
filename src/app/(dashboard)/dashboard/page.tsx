import { getUserAppointments } from '@/actions/appointment'
import { getUserClients, getUserPlanInfo, getUserTotalProductPrices, getUserTransactions, getUserBalance } from '@/actions/dashboard'
import DashbaordCard from '@/components/dashboard/cards'
import PlanUsage from '@/components/dashboard/plan-usage'
import InfoBar from '@/components/infobar'
import { Separator } from '@/components/ui/separator'
import { CalendarIcon, DollarSignIcon, PersonStandingIcon } from 'lucide-react'
import React from 'react'

const Page = async () => {
  const clients = await getUserClients()
  const sales = await getUserBalance() 
  const bookings = await getUserAppointments()
  const plan = await getUserPlanInfo()
  const transactions = await getUserTransactions()
  const products = await getUserTotalProductPrices()

  console.log('Transactions:', transactions) 

  return (
    <>
      <InfoBar />
      <div className="overflow-y-auto w-full chat-window flex-1 h-0 ml-2">
        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <DashbaordCard
          value={clients || 0}
          title="Clients"
          icon={<PersonStandingIcon />}
        />
        <DashbaordCard
          value={products || 0}
          sales
          title="Products Value"
          icon={<DollarSignIcon size={50} />}
        />
        <DashbaordCard
          value={bookings || 0}
          title="Appointments"
          icon={<CalendarIcon />}
        />
        <DashbaordCard
          value={sales || 0}
          sales
          title="Total Sales"
          icon={<DollarSignIcon size={50} />}
        />
      </div>
        
        <div className="w-full grid grid-cols-2 py-10">
          <div>
            <div>
              <h2 className="font-bolt text-2xl">Plan Usage</h2>
              <p className="text-sm font-light">
                A detailed overview of your metrics, usage, customers and more 
              </p>
            </div>
            <PlanUsage
              plan={plan?.plan! || 0}
              creditsRemaining={plan?.credits || 0}
              domains={plan?.domains || 0}
              clients={clients || 0}
            />
          </div>
          
          <div className="flex flex-col">
            <div className="w-full justify-between flex mb-5">
              <div className="flex gap-3 items-center">
                <p className="font-bold">Recent Transactions</p>
              </div>
              <p className="text-sm hover:underline hover:cursor-pointer hover:text-purple">
                See more
              </p>
            </div>
            <Separator orientation='horizontal' />
            
 {transactions?.data && transactions.data.length > 0 ? (
  transactions.data.map((transaction) => {
    // Déterminer la couleur et le préfixe selon le status
    let statusColor = 'text-gray-500'
    let prefix = ''
    
    if (transaction.status === 'succeeded') {
      statusColor = 'text-green-500'
      prefix = '+'
    } else if (transaction.status === 'failed') {
      statusColor = 'text-red-500'
      prefix = ''
    } else if (transaction.status === 'incomplete' || transaction.status === 'pending') {
      statusColor = 'text-orange-500'
      prefix = ''
    }
    
    return (
      <div
        key={transaction.id}
        className="flex gap-3 w-full justify-between items-center border-b-2 py-5"
      >
        <div className="flex flex-col gap-1">
          <p className="font-bold">
            {transaction.calculated_statement_descriptor || 'Transaction'}
          </p>
          <p className="text-sm text-gray-500 capitalize">
            {transaction.status}
          </p>
        </div>
        <p className={`font-bold text-xl ${statusColor}`}>
          {prefix}{transaction.amount / 100} USD
        </p>
      </div>
    )
  })
) : (
  <div className="flex items-center justify-center py-10 text-gray-500">
    <p>No recent transactions</p>
  </div>
)}
          </div>
        </div>
      </div>
    </>
  )
}

export default Page