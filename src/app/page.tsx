import Navbar from '@/components/navbar'
import Image from 'next/image'
import Link from 'next/link'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { pricingCards } from '@/constants/landing-page'
import clsx from 'clsx'
import { Check } from 'lucide-react'

const Home = () => {
  return (
   <main>
    <Navbar/>
    <section>
        <div className="flex items-center flex-col mt-[80px] gap-4">
          <span className="text-purple bg-purple/20 px-4 py-2 rounded-full text-sm">
            An AI powered sales assistant chatbot
          </span>
          
          <p className="text-center max-w-[500px]">
            Your AI powered sales assistant! Embed AuraSales AI into
            any website with just a snippet of code ! 
          </p>
          <Link
           href={'/dashboard'}
           className="bg-purple px-4 py-2 rounded-sm text-white hover:bg-purple/90">
            Start For Free
          </Link>
          
          <Image
            src={'/images/phone.png'}
            width={250}
            height={50}
            alt='phone mockup'
            className='max-w-lg'
          />
        </div>
      </section>

      <section className="flex justify-center flex-col gap-4 mt-10 items-center">
        <h2 className="text-4xl text-center">
          Choose what fits you right
        </h2>
        <p className="text-muted-foreground text-center max-w-lg">
          Our straightforward pricing plans are tailored to meet your needs. If 
          {" you're "} not ready to commit you can get started for free.
        </p>
      </section>
      <div className="flex justify-center gap-4 flex-wrap mt-6 px-4">
        {pricingCards.map((card) => (
          <Card
            key={card.title}
            className={clsx('w-[300px] flex flex-col justify-between min-h-[400px]', {
              'border-2 border-black': card.title === 'Unlimited',
            })}
          >
            <CardHeader>
              <CardTitle className='text-purple'>{card.title}</CardTitle>
              <CardDescription className='text-muted-foreground'>{card.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <div className='mb-4'>
                <span className="text-4xl font-bold ">{card.price}</span>
                <span className='text-muted-foreground'>
                  <span>/month</span>
                </span>
              </div>
              
              <ul className="space-y-2">
                {card.features.map((feature, index) => (
                  <li key={index} className="flex items-center">
                    <span className="mr-2 text-green-500"><Check/></span>
                    {feature}
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Link href={`/dashboard/`}
                className='bg-purple/40 border-purple border-2 p-2 w-full text-center font-bold rounded-md hover:bg-purple/20 hover:shadow-md transition-all duration-300'>
                Get Started 
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
   </main>
  )
}

export default Home
