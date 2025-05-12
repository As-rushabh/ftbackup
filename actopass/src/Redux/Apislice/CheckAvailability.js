import { api } from "../Api";

export const checkAvailabilitySlice = api.injectEndpoints({
  tagTypes: ["CheckAvailability"],
  endpoints: (builder) => ({
    checkAvailability: builder.mutation({
      query: ({
        eventId,
        date,
        totalTickets,
        SubDeatils,
        orgainerId,
        ticketTypeid,
      }) => ({
        url: "api/Payment/check-availability",
        method: "POST",
        body: {
          EventMasterid: eventId,
          OrganizerLoginId: orgainerId,
          TotalTicketQty: totalTickets,
          BookingDate: date,
          SubDeatils: SubDeatils.map((ticket) => ({
            EventMasterid: eventId,
            OrganizerLoginId: orgainerId,
            BookingQty: ticket.quantity,
            TicketTypeid: ticket.ticketTypeid,
            EventMaster_Seatins: ticket.EventMaster_Seatins,
          })),
        },
      }),
    }),
  }),
  overrideExisting: true,
});

export const { useCheckAvailabilityMutation } = checkAvailabilitySlice;
