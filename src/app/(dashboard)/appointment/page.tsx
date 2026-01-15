import React from 'react'
import { onGetAllBookingsForCurrentUser } from '@/actions/appointment'
import { currentUser } from '@clerk/nextjs'
import InfoBar from '@/components/infobar'
import AllAppointments from '@/components/appointment/all-appointments'
import { Card, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'

const Page = async () => {
  const user = await currentUser()
  if (!user) return null

  const domainBookings = await onGetAllBookingsForCurrentUser(user.id)
  const today = new Date()

  if (!domainBookings) {
    return (
      <div className="w-full flex justify-center items-center min-h-screen">
        <p className="text-lg text-muted-foreground">No Appointments</p>
      </div>
    )
  }

  // Correction de la fonction filter avec return
  const bookingsExistToday = domainBookings.bookings.filter((booking) => {
    const bookingDate = new Date(booking.date)
    // Comparaison plus robuste des dates (jour seulement)
    return (
      bookingDate.getDate() === today.getDate() &&
      bookingDate.getMonth() === today.getMonth() &&
      bookingDate.getFullYear() === today.getFullYear()
    )
  })

  return (
    <>
      <InfoBar />
      <div className=" ">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          <div className="lg:col-span-2 order-2 lg:order-1">
            <div className="bg-card rounded-lg shadow-sm p-4 md:p-6">
              <AllAppointments bookings={domainBookings.bookings} />
            </div>
          </div>

          <div className="lg:col-span-1 order-1 lg:order-2">
            <div className="sticky top-6">
              <div className="bg-card rounded-lg shadow-sm p-4 md:p-6 mb-6">
                <h2 className="text-xl font-semibold mb-4">
                  {"Today's"} Appointments 
                  <span className="ml-2 text-sm bg-purple-100 text-purple-800 px-2 py-1 rounded-full">
                    {bookingsExistToday.length}
                  </span>
                </h2>
                
                {bookingsExistToday.length > 0 ? (
                  <div className="space-y-4">
                    {bookingsExistToday.map((booking) => {
                      const hours = booking.createdAt.getHours()
                      const minutes = booking.createdAt.getMinutes().toString().padStart(2, '0')
                      const ampm = hours >= 12 ? 'PM' : 'AM'
                      const displayHours = hours % 12 || 12

                      return (
                        <Card
                          key={booking.id}
                          className="rounded-xl overflow-hidden hover:shadow-md transition-shadow duration-200"
                        >
                          <CardContent className="p-0">
                            <div className="flex flex-col sm:flex-row">
                              {/* Time slot - Pleine largeur sur mobile, réduit sur desktop */}
                              <div className="w-full sm:w-4/12 bg-purple-100 dark:bg-purple-900/20 py-6 sm:py-8 flex justify-center items-center font-bold text-lg sm:text-xl">
                                {booking.slot}
                              </div>
                              
                              {/* Booking details */}
                              <div className="flex-1 p-4">
                                {/* Created time and Domain - empilé sur mobile, côte à côte sur desktop */}
                                <div className="flex flex-col sm:flex-row justify-between gap-3 mb-3">
                                  <div className="text-sm">
                                    <span className="text-muted-foreground block mb-1">Created</span>
                                    <span className="font-medium">
                                      {displayHours}:{minutes} {ampm}
                                    </span>
                                  </div>
                                  <div className="text-sm">
                                    <span className="text-muted-foreground block mb-1">Domain</span>
                                    <span className="font-medium">
                                      {booking.customer.domain?.name || 'N/A'}
                                    </span>
                                  </div>
                                </div>

                                <Separator className="my-3" />

                                {/* Client info - Toujours empilé */}
                                <div className="flex items-center gap-3">
                                  <Avatar className="h-10 w-10">
                                    <AvatarFallback className="bg-purple-100 text-purple-800">
                                      {booking.email[0]?.toUpperCase() || 'U'}
                                    </AvatarFallback>
                                  </Avatar>
                                  <div>
                                    <p className="text-sm font-medium truncate max-w-[150px] sm:max-w-[200px]">
                                      {booking.email}
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                      Client
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      )
                    })}
                  </div>
                ) : (
                  <div className="text-center py-8 sm:py-12">
                    <div className="text-muted-foreground mb-2">
                      <svg className="w-12 h-12 mx-auto text-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <p className="text-muted-foreground">No appointments for today</p>
                    <p className="text-sm text-muted-foreground mt-1">Check back later!</p>
                  </div>
                )}
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  )
}

export default Page