import { api } from "../Api";

export const ticketSlice = api.injectEndpoints({
  endpoints: (builder) => ({
    getUserTickets: builder.query({
      // pageIndex = 1, pageCount
      query: ({ mobile, type = "Upcoming" }) =>
        // `gateway/tickets/${mobile}/${type}?PageIndex=${pageIndex}&PageCount=${pageCount}`,
        `gateway/tickets/${mobile}/${type}`,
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

export const {
  useGetUserTicketsQuery,
  useGetTicketByIdQuery,
  useGetTicketSessionTypeQuery,
} = ticketSlice;
