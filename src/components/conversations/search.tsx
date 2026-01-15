import React from 'react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { FormControl, FormField, FormItem } from "@/components/ui/form"
import { FieldValues, UseFormReturn } from 'react-hook-form'

type Props = {
  form: UseFormReturn<FieldValues>
  domains?:
    | {
        name: string 
        id: string 
        icon: string 
      }[]
    | undefined
}

const ConversationSearch = ({ form, domains }: Props) => {
  return (
    <div className="flex flex-col py-3 mr-2">
      <FormField
        control={form.control}
        name="domain"
        render={({ field }) => (
          <FormItem>
            <Select
              onValueChange={field.onChange}
              defaultValue={field.value}
              value={field.value}
            >
              <FormControl>
                <SelectTrigger className="px-3 py-3  text-sm border-[1px] rounded-md focus:ring-2 focus:ring-purple focus:outline-none focus:ring-offset-2">
                  <SelectValue placeholder="Domain name" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                {domains?.map((domain) => (
                  <SelectItem 
                    key={domain.id} 
                    value={domain.id}
                    className="cursor-pointer hover:bg-gray-50"
                  >
                    <div className="flex items-center gap-2">
                      <span>{domain.name}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormItem>
        )}
      />
    </div>
  )
}

export default ConversationSearch