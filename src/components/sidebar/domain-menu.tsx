import { useDomain } from '@/hooks/sidebar/use-domain'
import React from 'react'
import { Plus } from 'lucide-react'
import AppDrawer from '../drawer'
import FormGenerator from '../forms/form-generator'
import UploadButton from '../upload-button'
import { Button } from '../ui/button'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import Image from 'next/image'

type Props = {
  min?: boolean
  domains:
    | {
        id: string
        name: string
        icon: string | null
      }[]
    | null
    | undefined
}

const DomainMenu = ({ domains, min }: Props) => {
  const { loading, onAddDomain, errors, register, isDomain } = useDomain()

  return (
    <div className={cn('flex flex-col gap-3', min ? 'mt-3' : 'mt-6')}>
      
      <div className="flex justify-between items-center w-full">
        {!min && <p className="text-xs text-gray-500 uppercase tracking-wider">Domains</p>}

        <AppDrawer
          description="Add in your domain address to integrate your chatbot"
          title="Add your business domain"
          onOpen={
            <div
              className={cn(
                'cursor-pointer rounded-full border-2 border-gray-500/30 p-1 transition-all hover:bg-gray-100 flex items-center justify-center',
                min ? 'ml-2 ' : 'ml-auto'
              )}
            >
              <Plus className="w-4 h-4 text-gray-500" />
            </div>
          }
        >
            <form className="mt-6 flex flex-col gap-4 w-[600px]" onSubmit={onAddDomain}>
              <FormGenerator
                inputType="input"
                register={register}
                label="Domain"
                name="domain"
                errors={errors}
                placeholder="mydomain.com"
                type="text"
              />
              <UploadButton register={register} label="Upload Icon" errors={errors} />
              <Button type="submit" className="w-full bg-purple hover:bg-purple-700 text-white">
               {loading ? 'Adding Domain ...' : 'Add Domain'}
              </Button>
            </form>
        </AppDrawer>
      </div>

      {/* List of Domains */}
      <div className={cn('flex flex-col gap-2', min && 'items-center')}>
        {domains?.map((domain) => (
          <Link
            href={`/settings/${domain.name.split('.')[0]}`}
            key={domain.id}
            className={cn(
              'flex  gap-3 rounded-lg transition duration-300 cursor-pointer justify-start hover:bg-white ease-in-out',
              min ? 'p-2 hover:bg-white' : 'px-3 py-2 hover:bg-white',
              domain.name.split('.')[0] === isDomain && 'bg-white shadow-sm border'
            )}
          >
            {domain.icon ? (
              <Image
                src={`https://5u0kesvn9y.ucarecd.net/${domain.icon}/`}
                alt={domain.name}
                width={min ? 24 : 28}
                height={min ? 24 : 28}
                className={cn('rounded-md', min ? 'w-6 h-6' : 'w-7 h-7 ')}
              />
            ) : (
              <div className="w-7 h-7 bg-gray-300 rounded-md border-2 border-dashed" />
            )}

            {/* Show domain name only when NOT minimized */}
            {!min && <span className="text-sm font-medium truncate max-w-[180px]">{domain.name}</span>}
          </Link>
        ))}
      </div>
    </div>
  )
}

export default DomainMenu