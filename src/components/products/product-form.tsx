'use client'

import React from 'react'
import FormGenerator from '../forms/form-generator'
import { Button } from '../ui/button'
import { Loader } from '../loader'
import { useProducts } from '@/hooks/settings/use-settings'
import UploadButton from '../upload-button' // Assure-toi que le chemin est correct

type CreateProductFormProps = {
  id: string
}

const CreateProductForm = ({ id }: CreateProductFormProps) => {
  const { onCreateNewProduct, register, errors, loading } = useProducts(id)

  return (
    <form
      className="mt-3 w-full flex flex-col gap-8 py-10 max-w-2xl mx-auto"
      onSubmit={onCreateNewProduct}
    >
      <FormGenerator
        inputType="input"
        register={register}
        errors={errors}
        label="Product Name"
        name="name"
        placeholder="Your product name"
        type="text"
      />

      {/* Remplacement par UploadButton */}
      <div className="flex flex-col items-start gap-3">
        <UploadButton
          register={register}
          errors={errors}
          label="Upload Product Image"
          classname="w-full max-w-md"
        />
      </div>

      <FormGenerator
        inputType="input"
        register={register}
        errors={errors}
        label="Price"
        name="price"
        placeholder="0.00"
        type="text"
      />

      <Button
        type="submit"
        className="w-full bg-purple hover:bg-purple-800 text-white font-semibold py-6 "
        disabled={loading}
      >
        <Loader loading={loading}>Create Product</Loader>
      </Button>
    </form>
  )
}

export default CreateProductForm