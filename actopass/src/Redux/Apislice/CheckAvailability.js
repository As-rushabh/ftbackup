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

    checkAvailabilitySeasonPass: builder.mutation({
      query: ({ eventId, totalTickets, SubDeatils, organizerId }) => ({
        url: "api/Payment/check-availability-seasonpass",
        method: "POST",
        body: {
          EventMasterid: eventId,
          OrganizerLoginId: organizerId,
          TotalTicketQty: totalTickets,
          SubDeatils: SubDeatils.map((ticket) => ({
            EventMasterid: eventId,
            OrganizerLoginId: organizerId,
            BookingQty: ticket.quantity,
            TicketTypeid: ticket.ticketTypeid,
            EventMaster_SessionTypeid: ticket.sessionTypeid,
            EventMaster_Seatins: ticket.EventMaster_Seatins,
          })),
        },
      }),
    }),

    checkAvailabilityComboPass: builder.mutation({
      query: ({ eventId, date, totalTickets, SubDeatils, organizerId }) => ({
        url: "api/Payment/check-availability-combopass",
        method: "POST",
        body: {
          EventMasterid: eventId,
          TotalTicketQty: totalTickets,
          OrganizerLoginId: organizerId,
          BookDate: date,
          SubDeatils: SubDeatils.map((ticket) => ({
            EventMasterid: eventId,
            OrganizerLoginId: organizerId,
            BookingQty: ticket.quantity,
            TicketTypeid: ticket.ticketTypeid,
            EventMaster_ComoboTypeid: ticket.comboTypeid,
            EventMaster_Seatins: ticket.EventMaster_Seatins,
          })),
        },
      }),
    }),
  }),
  overrideExisting: true,
});

export const {
  useCheckAvailabilityMutation,
  useCheckAvailabilitySeasonPassMutation,
  useCheckAvailabilityComboPassMutation,
} = checkAvailabilitySlice;
