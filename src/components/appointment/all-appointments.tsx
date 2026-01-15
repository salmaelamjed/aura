import { APPOINTMENT_TABLE_HEADER } from '@/constants/menu'
import React from 'react'
import DataTable from '../table'
import { TableBody, TableCell, TableRow } from '../ui/table'
import { getMonthName } from '@/lib/utils'
import { CardDescription } from '../ui/card'

type Booking = {
  id: string
  email: string
  domainId: string
  date: Date
  slot: string
  createdAt: Date
  customer: {
    domain: {
      name: string
    } | null
  } | null
}

type Props = {
  bookings: Booking[] | undefined
}

const AllAppointments = ({ bookings }: Props) => {
  return (
    <DataTable headers={APPOINTMENT_TABLE_HEADER}>
      <TableBody>
        {bookings && bookings.length > 0 ? (
          bookings.map((booking) => (
            <TableRow key={booking.id}>
              <TableCell>{booking.email}</TableCell>
              <TableCell>
                <div>
                  {getMonthName(booking.date.getMonth())} {booking.date.getDate()},{' '}
                  {booking.date.getFullYear()}
                </div>
                <div className="uppercase font-medium">{booking.slot}</div>
              </TableCell>

              <TableCell>
                <div>
                  {getMonthName(booking.createdAt.getMonth())}{' '}
                  {booking.createdAt.getDate()} {booking.createdAt.getFullYear()}
                </div>
              </TableCell>

              <TableCell className="text-right">
                {booking.customer?.domain?.name}
              </TableCell>
            </TableRow>
          ))
        ) : (
          <TableRow>
            <TableCell colSpan={4} className="text-center py-10">
              <CardDescription>No appointments to show</CardDescription>
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </DataTable>
  )
}

export default AllAppointments