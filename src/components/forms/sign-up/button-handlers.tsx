// components/forms/sign-up/button-handlers.tsx
"use client"

import { Button } from '@/components/ui/button'
import { useAuthContextHook } from '@/context/use-auth-context'
import { useSignUpForm } from '@/hooks/sign-up/use-sign-up'
import { Loader2 } from 'lucide-react'
import Link from 'next/link'
import { useFormContext } from 'react-hook-form'

const ButtonHandler = () => {
  const { currentStep, setCurrentStep } = useAuthContextHook()
  const { formState, getFieldState, getValues } = useFormContext()
  const { onGenerateOTP, loading } = useSignUpForm()

  const { isDirty: isFullname } = getFieldState('fullname', formState)
  const { isDirty: isEmail } = getFieldState('email', formState)
  const { isDirty: isPassword } = getFieldState('password', formState)

  // Step 1 → Type selection
  if (currentStep === 1) {
    return (
      <div className="w-full flex flex-col gap-3 items-center mt-6">
        <Button
          type="button" // pas submit
          className="w-full bg-[#C084FC] hover:bg-[#A855F7]"
          onClick={() => setCurrentStep(2)}
        >
          Continue
        </Button>
        <p className="text-sm text-gray-600">
          Already have an account?{' '}
          <Link href="/auth/sign-in" className="font-bold text-[#C084FC]">
            Sign in
          </Link>
        </p>
      </div>
    )
  }

  // Step 2 → Account details
  if (currentStep === 2) {
    const isFormValid = isFullname && isEmail && isPassword

    return (
      <div className="w-full flex flex-col gap-3 items-center mt-6">
        <Button
          type="button"
          disabled={!isFormValid || loading}
          className="w-full bg-[#C084FC] hover:bg-[#A855F7] disabled:opacity-50"
          onClick={() =>
            onGenerateOTP(
              getValues('email'),
              getValues('password'),
              () => setCurrentStep(3) 
            )
          }
        >
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Sending OTP...
            </>
          ) : (
            'Continue'
          )}
        </Button>
        <p className="text-sm text-gray-600">
          Already have an account?{' '}
          <Link href="/auth/sign-in" className="font-bold text-[#C084FC]">
            Sign in
          </Link>
        </p>
      </div>
    )
  }

  // Step 3 → OTP
  return (
    <div className="w-full flex flex-col gap-3 items-center mt-6">
      <Button
        type="submit"
        disabled={loading}
        className="w-full bg-[#C084FC] hover:bg-[#A855F7]"
      >
        {loading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Creating account...
          </>
        ) : (
          'Create an account'
        )}
      </Button>
      <p className="text-sm text-gray-600">
        Already have an account?{' '}
        <Link href="/auth/sign-in" className="font-bold text-[#C084FC]">
          Sign in
        </Link>
      </p>
    </div>
  )
}

export default ButtonHandler