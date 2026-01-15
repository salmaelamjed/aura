import ButtonHandler from '@/components/forms/sign-up/button-handlers'
import SignUpFormProvider from '@/components/forms/sign-up/form-provider'
import HighLightBar from '@/components/forms/sign-up/highlight-bar'
import RegistrationFormStep from '@/components/forms/sign-up/registration-step'
import React from 'react'
const SignUp = () => {
  return (
   <div className="min-h-screen grid place-items-center px-4 ">
      <div className="w-full max-w-3xl p-6">
        <SignUpFormProvider>
          <div className="flex flex-col gap-3">
            <RegistrationFormStep/>
            <ButtonHandler/>
              <HighLightBar/>
          </div>
        </SignUpFormProvider>
      </div>
   </div>
  )
}

export default SignUp
