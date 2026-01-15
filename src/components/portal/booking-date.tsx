import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Card, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { APPOINTMENT_TIME_SLOTS } from '@/constants/timeslot'
import { cn } from '@/lib/utils'
import React from 'react'
import { FieldValues, UseFormRegister } from 'react-hook-form'

type Props={
    date : Date | undefined
    onBooking : React.Dispatch<React.SetStateAction<Date | undefined>>
    onBack(): void
    onSlot(slot: string ):void 
    register : UseFormRegister<FieldValues>
    currentSlot?: string 
    loading : boolean 
    bookings :|{
        date : Date 
        slot : string 
    }[] | undefined
}

const BookAppointmentDate = ({
    date,
    onBooking,
    onBack,
    onSlot,
    register,
    currentSlot,
    loading,
    bookings
}: Props) => {

    const isBookButtonDisabled = !date || !currentSlot || loading
    
    return (
        <div className="min-h-[89vh] flex flex-col px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex justify-center items-center mb-12">
                <h2 className="text-3xl sm:text-4xl font-bold">Book a meeting</h2>
            </div>

            <div className="flex-grow flex flex-col lg:flex-row gap-10 justify-center items-start overflow-y-auto">
                <div className="w-full lg:w-[400px] max-w-md lg:max-w-none text-center lg:text-left">
                    <h6 className='font-bold text-xl mb-3'>Discovery Call</h6>
                    <CardDescription className='text-base sm:text-lg'>
                        During this call, we aim to explore potential avenues for 
                        partnership, promotional opportunities, or any other means 
                        through which we can contribute to the success of your company
                    </CardDescription>
                </div>

                <div className="flex flex-col lg:flex-row items-start gap-8 w-full max-w-5xl">
                    <div className="flex justify-center lg:justify-start w-full lg:w-auto">
                        <Calendar
                            mode='single'
                            selected={date}
                            onSelect={onBooking} 
                            className='rounded-md border shadow-sm'
                            disabled={(date) => date < new Date()}
                            numberOfMonths={2}
                        />
                    </div>
                    
                    <div className="w-full">
                        <h3 className="text-xl font-semibold mb-4 text-center lg:text-left">Available Time Slots</h3>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-2 gap-3">
                            {APPOINTMENT_TIME_SLOTS.map((slot, key) => {
                                const isSlotBooked = bookings && bookings.some((booking) =>
                                    `${booking.date.getDate()}/${booking.date.getMonth()}` ===
                                    `${date?.getDate()}/${date?.getMonth()}` && 
                                    booking.slot === slot.slot
                                )
                                
                                const isSelected = currentSlot === slot.slot
                                const isDisabled = isSlotBooked
                                
                                return (
                                    <Label 
                                        htmlFor={`slot-${key}`}
                                        key={key}
                                        className={cn(
                                            "flex items-center justify-center",
                                            isDisabled && "cursor-not-allowed opacity-60"
                                        )}
                                    >
                                        <Card
                                            onClick={() => !isDisabled && onSlot(slot.slot)}
                                            className={cn(
                                                "w-full px-4 py-3 transition-all duration-150 ease-in-out",
                                                "flex items-center justify-center",
                                                isDisabled 
                                                    ? 'bg-gray-200 border-gray-300' 
                                                    : isSelected
                                                        ? 'bg-purple text-white border-purple'
                                                        : 'bg-purple-50 border-purple hover:bg-purple-100 hover:border-purple-600 cursor-pointer',
                                                "min-h-[60px]"
                                            )}
                                        >
                                            <Input
                                                disabled={isDisabled}
                                                className='hidden'
                                                type='radio'
                                                value={slot.slot}
                                                {...register('slot')}
                                                id={`slot-${key}`}
                                            />
                                            <span className="font-medium text-sm sm:text-base">
                                                {slot.slot}
                                            </span>
                                        </Card>
                                    </Label>
                                )
                            })}
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-between mt-8 pt-6">
                <Button
                    type='button'
                    onClick={onBack}
                    variant={'outline'}
                    className="px-6 py-6 text-base sm:text-lg"
                >
                    Update Questions?
                </Button>
                <Button
                    type='submit'
                    disabled={isBookButtonDisabled}
                    className={cn(
                        "px-8 py-6 text-base sm:text-lg",
                        isBookButtonDisabled 
                            ? 'opacity-50 cursor-not-allowed bg-purple' 
                            : 'bg-purple hover:bg-purple-700'
                    )}
                >
                   {loading ? 'Booking...' : 'Book Appointment'}
                </Button>
            </div>
        </div>
    )
}

export default BookAppointmentDate