import React, { ReactNode } from 'react'
import { Table, TableHead, TableHeader, TableRow } from '../ui/table'
import { cn } from '@/lib/utils'

type DataTableProps={
    headers : string[]
    children : ReactNode
}
const DataTable = ({headers, children}:DataTableProps
) => {
  return (
    <Table className='rounded-t-xl overflow-hidden w-full'>
        <TableHeader>
            <TableRow className='bg-purple hover:bg-purple-800'>
                {headers.map((header, key)=>(
                    <TableHead
                    key={key}
                    className={cn(
                        key == header.length-1 && 'text-right' ,'text-white'
                    )}
                    >
                        {header} 
                    </TableHead>
                )
                    
                )}
            </TableRow>
        </TableHeader>
        {children}
    </Table>
  )
}

export default DataTable
