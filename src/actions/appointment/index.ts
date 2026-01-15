'use server';

import {client} from "@/lib/prisma";
import { currentUser } from "@clerk/nextjs";

export const onDomainCustomerResponses = async (customerId: string) => {
  try {
    const customerQuestions = await client.customer.findUnique({
      where: {
        id: customerId,
      },
      select: {
        email: true,
        questions: {
          select: {
            id: true,
            question: true,
            answered: true,
          },
        },
      },
    });

    if (customerQuestions) {
      return customerQuestions;
    }
  } catch (error) {
    console.log(error);
  }
};

export const onGetAllDomainBookings = async (domainId: string) => {
  try {
    const bookings = await client.booking.findMany({
      where: { domainId },
      select: {
        slot: true,
        date: true,
      },
    });

    if (bookings) {
      // Convertir la string en vrai objet Date
      return bookings.map((b) => ({
        ...b,
        date: new Date(b.date),
      }));
    }
  } catch (error) {
    console.log(error);
  }
};

export const onBookNewAppointment = async (
  domainId: string,
  customerId: string,
  slot: string,
  date: Date,
  email: string
) => {
  try {
    const dateString = date.toISOString();
    const booking = await client.customer.update({
      where: {
        id: customerId,
      },
      data: {
        bookings: {
          create: {
            domainId,
            slot,
            date: dateString,
            email,
          },
        },
      },
    });
    if (booking) {
      return {
        status: 200,
        message: "Booking created",
      };
    } else {
      return {
        status: 500,
        message: "Failed to create booking",
      };
    }
  } catch (error) {
    console.log(error);
    return {
      status: 500,
      message: "Error creating booking",
    };
  }
};


export const saveAnswers = async (
  questions: [question: string],
  customerId: string
) => {
  try {
    for (const question in questions) {
      await client.customer.update({
        where: {
          id: customerId,
        },
        data: {
          questions: {
            update: {
              where: {
                id: question,
              },
              data: {
                answered: questions[question],
              },
            },
          },
        },
      });
    }

    return {
      status: 200,
      message: "Update Responses",
    };
  } catch (error) {
    console.log(error);
    return {
      status: 500,
      message: "Error updating responses",
    };
  }
};

export const onGetAllBookingsForCurrentUser = async (clerkId: string) => {
  try {
    //get all the ids in an array element as string
    const bookings = await client.booking.findMany({
      where: {
        customer: {
          domain: {
            user: {
              clerkId,
            },
          },
        },
      },
      select: {
        id: true,
        slot: true,
        createdAt: true,
        date: true,
        email: true,
        domainId: true,
        customer: {
          select: {
            domain: {
              select: {
                name: true,
              },
            },
          },
        },
      },
    });

    if (bookings) {
      // Manually convert the string date to Date
      const formattedBookings = bookings.map((booking) => ({
        ...booking,
        date: new Date(booking.date),
        createdAt: new Date(booking.createdAt),
      }));

      return {
        bookings: formattedBookings,
      };
    }
  } catch (error) {
    console.log(error);
  }
};

export const getUserAppointments = async () => {
  try {
    const user = await currentUser();
    if (user) {
      const bookings = await client.booking.count({
        where: {
          customer: {
            domain: {
              user: {
                clerkId: user.id,
              },
            },
          },
        },
      });
      if (bookings) {
        return bookings;
      }
    }
  } catch (error) {
    console.log(error);
  }
};