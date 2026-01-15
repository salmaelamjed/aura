import React from 'react'
import DataTable from '../table'
import { EMAIL_MERKETING_HEADER } from '@/constants/menu'
import { TableCell, TableRow } from '../ui/table'
import { Card } from '../ui/card'
import { cn } from '@/lib/utils'
import SideSheet from '../sheet'
import CustomerAnswers from './answers'

type Props = {
  domains: {
    customer: {
      domain: { name: string } | null
      id: string
      email: string
    }[]
  }[]
  onSelect: (email: string) => void
  select: string[]
  onId: (id: string) => void
  id?: string
}

const CustomerTable = ({ domains, onSelect, select, onId, id }: Props) => {
  return (
    <DataTable headers={EMAIL_MERKETING_HEADER}>
      {domains.map((domain) =>
        domain.customer.map((c) => (
          <TableRow key={c.id}>
            <TableCell>
              <Card
                onClick={() => onSelect(c.email as string)}
                className={cn(
                  'rounded-full w-5 h-5 border-4 cursor-pointer',
                  select.includes(c.email as string)
                    ? 'bg-violet-500 '
                    : 'bg-purple-200 '
                )}
              />
            </TableCell>
            <TableCell>{c.email}</TableCell>
            <TableCell>
              <SideSheet
                title="Answers"
                description="Customer answers are stored by the bot when your customers respond back"
                trigger={
                  <Card
                    className="bg-purple-200 py-2 px-4  cursor-pointer text-gray-700 hover:bg-violet transition"
                    onClick={() => onId(c.id)}
                  >
                    View
                  </Card>
                }
              >
                <CustomerAnswers id={id} />
              </SideSheet>
            </TableCell>
            <TableCell className="text-right">{c.domain?.name || '—'}</TableCell>
          </TableRow>
        ))
      )}
    </DataTable>
  )
}

export default CustomerTable