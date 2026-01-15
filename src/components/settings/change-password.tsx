'use client'
import React from 'react'
import { Section } from '../section-label'
import FormGenerator from '../forms/form-generator'
import { Button } from '../ui/button'
import { Loader } from '../loader'
import { useChangePassword } from '@/hooks/settings/use-change-password'

const ChangePassword = () => {
    const { register, onChangePassword, loading, errors } = useChangePassword()
    
    return (
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6 md:gap-10">
        <div className="md:col-span-1">
          <Section
            label='Change Password'
            message='Reset your password'
          />
        </div>
        
        {/* Formulaire - prend toute la largeur sur mobile, 4 colonnes sur desktop */}
        <form onSubmit={onChangePassword} className="md:col-span-4">
          <div className="flex flex-col w-full max-w-[500px] gap-3">
            <FormGenerator
              register={register}
              errors={errors}
              name='password'
              placeholder='New Password'
              type='password' 
              inputType='input'
            />
            <FormGenerator
              register={register}
              errors={errors}
              name='confirmPassword'
              placeholder='Confirm Password'
              type='password' 
              inputType='input'
            />
            <Button 
              type="submit" 
              className='bg-purple text-white font-semibold hover:bg-purple'
              disabled={loading}
            >
              <Loader loading={loading}>Change Password</Loader>
            </Button>
          </div>
        </form>
      </div>
    )
}

export default ChangePassword