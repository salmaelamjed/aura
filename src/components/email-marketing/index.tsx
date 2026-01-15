'use client'

import { useEmailMarketing } from '@/hooks/email-marketing/use-marketing'
import CustomerTable from './customer-table'
import { Button } from '../ui/button'
import { Calendar1Icon, ContactIcon, Plus } from 'lucide-react'
import Modal from '../modal' 
import { Card, CardContent, CardDescription, CardTitle } from '../ui/card'
import { Loader } from '../loader'
import FormGenerator from '../forms/form-generator'
import { cn, getMonthName } from '@/lib/utils'
import EditEmail from './edit-email'

type Props = {
  campaigns: {
    name: string
    id: string
    customers: string[]
    createdAt: Date
    template: string | null 
  }[]
  domains: {
    customer: {
      domain: { name: string } | null
      id: string
      email: string | null
    }[]
  }[]
  subscription: {
    plan: 'STANDARD' | 'PRO' | 'ULTIMATE'
    credits: number
  } | null
}

const EmailMarketing = ({ campaigns, domains, subscription }: Props) => {
  const {
    onSelectedEmails,
    isSelected,
    onCreateCampain,
    register,
    errors,
    loading,
    onSelectCampain,
    processing,
    onAddCustomersToCampain,
    campaignId,
    onBulkEmail,
    registerEmail,
    onCreateEmailTemplate,
    editing,
    setValue,
    emailErrors,
  } = useEmailMarketing()

  console.log("Campaigns received:", campaigns) // Debug log

  return (
    <div className='w-full flex-1 h-0 grid lg:grid-cols-2 gap-10 grid-cols-1'>
      <CustomerTable
        domains={domains}
        onSelect={onSelectedEmails}
        select={isSelected}
      />

      <div className="flex flex-col gap-6">
        <div className="flex gap-3 justify-end flex-wrap">
          <Button
            disabled={isSelected.length === 0 || !campaignId || processing}
            onClick={onAddCustomersToCampain}
          >
            <Loader loading={processing}>
              <Plus className="mr-2 h-4 w-4" />
              Add to Campaign
            </Loader>
          </Button>

          <Modal
            title="Create a new campaign"
            description="Give your campaign a name to get started"
            trigger={
              <Card className='flex gap-2 items-center px-4 py-2 cursor-pointer hover:bg-gray-50 transition'>
                <Plus className="h-4 w-4" />
                Create Campaign
              </Card>
            }
          >
            <form onSubmit={onCreateCampain} className="space-y-4">
              <FormGenerator
                name="name"
                register={register}
                errors={errors}
                inputType="input"
                type="text"
                placeholder="My awesome campaign"
                label="Campaign Name"
              />
              <Button type="submit" className="w-full" disabled={loading}>
                <Loader loading={loading}>Create Campaign</Loader>
              </Button>
            </form>
          </Modal>
          
          <Card className='p-2'>
            <CardDescription className='font-bold'>
              {subscription?.credits || 0} credits
            </CardDescription>
          </Card>
        </div>

        <div className="flex flex-col items-end mt-5 gap-3">
          {campaigns && campaigns.length > 0 ? (
            campaigns.map((camp) => (
              <Card 
                key={camp.id}
                className={cn(
                  'p-5 min-w-full lg:min-w-[600px] cursor-pointer transition-colors',
                  campaignId === camp.id ? 'bg-gray-50 border-purple-500' : ''
                )}
                onClick={() => onSelectCampain(camp.id)}
              >
                <CardContent className='p-0 flex flex-col items-center gap-3'>
                  <div className="flex w-full justify-between items-center">
                    <div className="flex gap-2 items-center">
                      <Calendar1Icon className="h-4 w-4" />
                      <CardDescription>
                        Created {getMonthName(camp.createdAt.getMonth())}
                        {' '}
                        {camp.createdAt.getDate()}th
                      </CardDescription>
                    </div>
                    <div className="flex gap-2">
                      <ContactIcon className="h-4 w-4" />
                      <CardDescription>
                        {camp.customers.length} customer{camp.customers.length !== 1 ? 's' : ''} added
                      </CardDescription>
                    </div>
                  </div>
                  
                  <div className='flex w-full justify-between items-center flex-wrap gap-3'>
                    <CardTitle className='text-xl'>{camp.name}</CardTitle>
                    <div className="flex gap-3">
                      <Modal
                        title='Edit Email'
                        description='This email will be sent to campaign members'
                        trigger={
                          <Card className='rounded-lg cursor-pointer bg-purple-200 px-5 font-semibold text-sm hover:bg-purple-300 text-gray-700 py-2'>
                            Edit Email
                          </Card>
                        }
                      >
                        <EditEmail
                          register={registerEmail}
                          errors={emailErrors}
                          setDefault={setValue}
                          id={camp.id}
                          onCreate={onCreateEmailTemplate}
                        />
                      </Modal>
                      
                      <Button
                        variant={'default'}
                        className='rounded-lg'
                        disabled={
                          !camp.template || 
                          camp.template === 'null' || 
                          camp.customers.length === 0
                        }
                        onClick={() => onBulkEmail(camp.customers, camp.id)}
                      >
                        {!camp.template || camp.template === 'null' 
                          ? "Create Template First" 
                          : camp.customers.length === 0 
                            ? "Add Customers First" 
                            : "Send"}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card className='p-10 min-w-full lg:min-w-[600px]'>
              <CardDescription className='text-center'>
                No campaigns yet. Create your first campaign to get started!
              </CardDescription>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

export default EmailMarketing