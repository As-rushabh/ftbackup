import { api } from "../Api";

export const ticketSlice = api.injectEndpoints({
  endpoints: (builder) => ({
    getUserTickets: builder.query({
      query: ({ mobile, type = "Upcoming", pageIndex = 1, pageCount }) =>
        `gateway/tickets/${mobile}/${type}?PageIndex=${pageIndex}&PageCount=${pageCount}`,
    }),
    getTicketById: builder.query({
      query: (BookTicketid) => `gateway/ticket/${BookTicketid}`,
    }),

    getTicketSessionType: builder.query({
      query: ({ eventMasterId }) =>
        `/gateway/ticket/session/types/${eventMasterId}`,
    }),
  }),
  overrideExisting: true,
});

export const { useGetUserTicketsQuery, useGetTicketByIdQuery, useGetTicketSessionTypeQuery } = ticketSlice;
