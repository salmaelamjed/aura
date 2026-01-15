import { currentUser } from "@clerk/nextjs";
import { redirect } from "next/navigation";
import React from 'react'
import Image from "next/image";

type Props = {
  children: React.ReactNode
}

const Layout = async ({ children }: Props) => {
  const user = await currentUser()

  if (user) redirect('/')
  
  return (
    <div className="h-screen flex w-full justify-center">
      {/* Partie gauche - Formulaire */}
      <div className="flex w-[600px] lg:w-full flex-col items-center justify-center"> {/* Changé ici */}
        <div className="flex justify-center w-full mb-8"> {/* Changé ici */}
          <Image
            src={'/images/landinglogo.svg'}
            alt='logo'
             width={300}
              height={150}
            priority
          />
        </div>
        {children}
      </div>
      
      {/* Partie droite - Image (seulement sur desktop) */}
      <div className="hidden lg:flex flex-1 max-h-full overflow-hidden bg-cream relative flex-col pt-10 lg:pt-0 gap-3">
        <h2 className="text-gravel md:text-4xl font-bold">
          Hi I&apos;m your AI powered sales assistant, AuraSales!
        </h2>
        <p className="text-iridium md:text-sm mb-10">
          AuraSales: The end of forms. We capture leads through digital body language – silently, seamlessly, successfully
          <br />
          something never done before  
        </p>
        <div className="hidden lg:flex flex-1 bg-blue-500 relative">
          <div className="bg-cream p-10 max-w-lg z-10">
            <h2 className="text-gravel text-4xl font-bold">Titre</h2>
            <p className="text-iridium text-lg">Description</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Layout