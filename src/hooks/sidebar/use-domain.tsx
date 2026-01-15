'use client'

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { UploadClient } from '@uploadcare/upload-client' 
import { AddDomainSchema } from "@/schema/settings.schema"
import { usePathname, useRouter } from "next/navigation"            
import { useEffect, useState } from "react"
import { onIntegrateDomain } from "@/actions/settings"
import { toast } from "sonner"
import { z } from "zod"

const upload=new UploadClient({
      publicKey:process.env.NEXT_PUBLIC_UPLOAD_CARE_KEY as string,
})

type AddDomainFormData = z.infer<typeof AddDomainSchema>


export const useDomain = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AddDomainFormData>({
    resolver: zodResolver(AddDomainSchema),
  })

  const pathname = usePathname()
  const router = useRouter()
  const [loading, setLoading] = useState<boolean>(false)
  const [isDomain, setIsDomain] = useState<string | undefined>(undefined)

  useEffect(() => {
    const domain = pathname.split("/").pop()
    setIsDomain(domain === "domain" ? undefined : domain)
  }, [pathname])

  const onAddDomain = handleSubmit(async (values: AddDomainFormData) => {
    setLoading(true)
    try {
      const uploaded = await upload.uploadFile(values.image[0])
      const domain = await onIntegrateDomain(values.domain, uploaded.uuid)

      if (domain) {
        reset()
        if (domain.status === 200) {
          toast.success(domain.message)
        } else {
          toast.error( `${domain.message}` )
        }
        router.refresh() 
      }
    } catch (error) {
      console.error("Upload failed:", error)
      toast.error("Failed to upload image or add domain")
    } finally {
      setLoading(false)
    }
  })

  return {
    register,
    onAddDomain,
    loading,
    isDomain,
    errors,
  }
}