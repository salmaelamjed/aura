"use client";

import SignInFormProvider from '@/components/forms/sign-in/form-provider';
import LoginForm from '@/components/forms/sign-in/login-form';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useSignInForm } from '@/hooks/sign-in/use-sign-in';

const SignInPage = () => {
  const { loading } = useSignInForm();

  return (
    <div className="min-h-screen grid place-items-center px-4">
      <div className="w-full max-w-lg p-6 md:p-10 border border-iridium/20 rounded-lg shadow-lg">
        <SignInFormProvider>
          <div className="flex flex-col gap-8">
            <LoginForm />

            <div className="flex flex-col gap-4 items-center">
              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-purple hover:bg-secondary"
              >
                {loading ? "Logging..." : "Login"}
              </Button>

              <p className="text-sm">
                You {"don't"} have an account?{' '}
                <Link href="/auth/sign-up" className="font-bold text-purple hover:underline">
                  Create an account
                </Link>
              </p>
            </div>
          </div>
        </SignInFormProvider>
      </div>
    </div>
  );
};

export default SignInPage;