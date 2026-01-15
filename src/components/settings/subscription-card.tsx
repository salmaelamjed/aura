import React from 'react'
import { Label } from '../ui/label'
import { Card, CardContent, CardDescription, CardTitle } from '../ui/card'
import { cn } from '@/lib/utils'
import { Input } from '../ui/input'

type PlanType = 'STANDARD' | 'PRO' | 'ULTIMATE'

type Props = {
  title: string 
  description: string 
  price: string
  onPayment: (payment: PlanType) => void
  payment: PlanType  // Changer string en PlanType
  id: PlanType       // Changer string en PlanType
}

const SubscriptionCard = ({
  title,
  description,
  price,
  onPayment,
  payment, 
  id
}: Props) => {
  
  // Fonction de gestion du clic
  const handleCardClick = () => {
    onPayment(id)
  }

  // Fonction pour gérer le changement de radio
  const handleRadioChange = () => {
    onPayment(id)
  }

  return (
    <div onClick={handleCardClick} className="cursor-pointer">
      <Label htmlFor={id} className="cursor-pointer">
        <Card
          className={cn(
            'w-full cursor-pointer transition-all hover:border-purple/50',
            payment === id && 'border-2 border-purple bg-purple/5'
          )}
        >
          <CardContent className='flex justify-between items-center p-4'>
            <div className="flex items-center gap-3">
              <Card className={cn(
                'flex justify-center p-3 border-none bg-gray-50'
              )}>
                <CardTitle className='text-sm font-bold text-purple'>
                  {price === "0" ? "FREE" : `${price} DH`}
                </CardTitle>
              </Card>
              <div>
                <CardDescription className='font-bold text-base'>
                  {title}
                </CardDescription>
                <CardDescription className='font-light text-sm'>
                  {description}
                </CardDescription>
              </div>
            </div>
            
            {/* Radio button amélioré */}
            <div className="flex items-center">
              <div className={cn(
                'w-5 h-5 rounded-full border-2 flex items-center justify-center',
                payment === id 
                  ? 'border-purple bg-purple' 
                  : 'border-gray-300 bg-white'
              )}>
                {payment === id && (
                  <div className="w-2 h-2 rounded-full bg-white"></div>
                )}
              </div>
              
              {/* Input radio caché mais fonctionnel */}
              <Input 
                type='radio'
                id={id}
                name="subscription-plan"
                value={id}
                checked={payment === id}
                onChange={handleRadioChange}
                className="hidden"
                readOnly
              />
            </div>
          </CardContent>
        </Card>
      </Label>
    </div>
  )
}

export default SubscriptionCard